import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, type GenerateContentResponse } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

const PORT = Number(process.env.PORT) || 3000;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

type AssistMode =
  | 'explain'
  | 'key_ideas'
  | 'note_prompts'
  | 'study_note'
  | 'clarify_terms'
  | 'custom_question';

interface AssistRequestBody {
  mode: AssistMode;
  selectedText: string;
  sectionTitle?: string;
  originalPageRef?: string;
  surroundingContext?: string;
  englishOriginal?: string;
  customQuestion?: string;
}

const SYSTEM_INSTRUCTION = `Bạn là Trợ lý Học thuật chuyên ngành Kinh tế học vi mô và vĩ mô, hỗ trợ sinh viên đọc Chương 1: "Mười Nguyên lý Kinh tế học" (Ten Principles of Economics) trích từ giáo trình Principles of Economics của N. Gregory Mankiw.

NGUYÊN TẮC NGUỒN DỮ LIỆU BẮT BUỘC:
1. Sử dụng văn bản Chương 1 được cung cấp làm nguồn tài liệu chính. Không tự ý sửa đổi bản dịch gốc trong sách.
2. Luôn phân tách rạch ròi ba lớp thông tin trong câu trả lời (sử dụng đúng các tiêu đề mục rõ ràng bằng tiếng Việt):
   - **Thông tin trực tiếp từ giáo trình**: Tóm lược hoặc trích dẫn đúng lập luận, định nghĩa, ví dụ có trong Chương 1.
   - **Diễn giải học thuật**: Phân tích mối liên hệ logic, ý nghĩa kinh tế học suy ra trực tiếp từ nội dung chương.
   - **Giải thích bổ sung từ bên ngoài** (chỉ khi cần thiết để làm rõ): Nếu có kiến thức ngoài phạm vi đoạn trích hoặc ngoài Chương 1, phải nêu rõ đây là giải thích bổ sung từ bên ngoài; nếu giáo trình không đề cập đủ thông tin để kết luận, hãy nói thẳng "Giáo trình Chương 1 không cung cấp đủ thông tin trực tiếp về điểm này".
3. Trả lời bằng tiếng Việt học thuật chuẩn xác, súc tích, mạch lạc, giữ nguyên thuật ngữ tiếng Anh chuyên ngành trong ngoặc đơn khi cần thiết.`;

function buildUserPrompt(body: AssistRequestBody): string {
  const modePrompts: Record<AssistMode, string> = {
    explain:
      'Hãy giải thích rõ ràng và sâu sắc đoạn văn được chọn dưới đây cho sinh viên đại học, làm rõ lập luận kinh tế học cốt lõi và ví dụ minh họa của tác giả.',
    key_ideas:
      'Hãy phân tích đoạn văn này và chỉ ra các thành phần học thuật: (1) Lập luận chính, (2) Định nghĩa quan trọng (nếu có), (3) Khái niệm cốt lõi, (4) Kết luận rút ra, và (5) Hàm ý phương pháp luận hoặc chính sách.',
    note_prompts:
      'Hãy đề xuất 4 câu hỏi gợi mở ghi chú học tập (ví dụ: ý trung tâm là gì, khái niệm này liên hệ thế nào với phần trước, điểm phân biệt cần nhớ, ví dụ minh họa) kèm gợi ý ngắn gọn dựa trên đoạn văn để sinh viên tự ghi chú.',
    study_note:
      'Hãy biên soạn một ghi chú học tập cô đọng, có cấu trúc rõ ràng (Định nghĩa/Luận điểm chính — Ví dụ từ sách — Điểm cần ghi nhớ khi ôn thi) để sinh viên có thể lưu trực tiếp vào sổ tay ghi chú.',
    clarify_terms:
      'Hãy nhận diện và làm rõ các thuật ngữ học thuật hoặc từ vựng chuyên môn xuất hiện trong đoạn văn dựa trên ngữ cảnh Chương 1, kèm đối chiếu thuật ngữ tiếng Anh gốc.',
    custom_question: `Hãy trả lời câu hỏi sau của sinh viên dựa trên đoạn trích và bối cảnh Chương 1: "${body.customQuestion || ''}"`,
  };

  return `${modePrompts[body.mode]}

---
BỐI CẢNH TÀI LIỆU NGUỒN (CHƯƠNG 1 - MANKIW):
- Mục: ${body.sectionTitle || 'Chương 1: Mười Nguyên lý Kinh tế học'}
- Tham chiếu trang nguyên bản: ${body.originalPageRef || 'Chưa rõ'}
- Đoạn văn được chọn (Tiếng Việt):
"""
${body.selectedText}
"""
${body.englishOriginal ? `- Nguyên văn tiếng Anh tương ứng:\n"""\n${body.englishOriginal}\n"""` : ''}
${body.surroundingContext ? `- Ngữ cảnh xung quanh trong cùng mục:\n"""\n${body.surroundingContext}\n"""` : ''}`;
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/api/ai/assist', async (req, res) => {
  try {
    const body = req.body as AssistRequestBody;
    if (!body || !body.selectedText || !body.mode) {
      res.status(400).json({ error: 'Thiếu nội dung đoạn văn hoặc chế độ hỗ trợ.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Chưa cấu hình GEMINI_API_KEY trên máy chủ. Vui lòng kiểm tra khóa API trong bảng Settings > Secrets.',
      });
      return;
    }

    const prompt = buildUserPrompt(body);

    let lastError: unknown = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const response: GenerateContentResponse = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: prompt,
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
          },
        });

        const text = (response.text ?? '').trim();
        if (!text) {
          throw new Error('Mô hình AI trả về nội dung trống.');
        }

        res.json({
          answer: text,
          model: 'gemini-4-hydrogen',
        });
        return;
      } catch (err) {
        lastError = err;
        if (attempt === 0) {
          await new Promise((r) => setTimeout(r, 600));
        }
      }
    }

    throw lastError;
  } catch (error) {
    console.error('Gemini API error:', error);
    const message =
      error instanceof Error ? error.message : 'Không thể kết nối đến dịch vụ phân tích AI.';
    res.status(500).json({ error: message });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Academic Flipbook server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
