import type { FlipPage } from '../types/book';

export const CHAPTER_1_PAGES_PART_1: FlipPage[] = [
  {
    digitalPage: 1,
    originalPageRange: 'Nguyên bản tr. 3',
    runningHeaderLeft: 'PHẦN I · NHẬP MÔN',
    runningHeaderRight: 'CHƯƠNG 1 · MƯỜI NGUYÊN LÝ KINH TẾ HỌC',
    sectionId: 'intro',
    blocks: [
      {
        blockId: 'c1-hero',
        sectionId: 'intro',
        type: 'chapter_hero',
        originalPageRef: 'tr. 3',
        titleVi: 'Mười Nguyên lý Kinh tế học',
        titleEn: 'Ten Principles of Economics',
        subtitleVi: 'Chương 1 · Phần I: Nhập môn',
        subtitleEn: 'Chapter 1 · Part I: Introduction',
        imageUrl: '/src/assets/images/chapter_one_seminar_1796145498780.jpg',
        imageCaptionVi: 'Minh họa mở đầu Chương 1: Thảo luận học thuật về sự khan hiếm và các lựa chọn kinh tế.',
        viText: 'Mười Nguyên lý Kinh tế học',
        enText: 'Ten Principles of Economics',
      },
      {
        blockId: 'c1-p1',
        sectionId: 'intro',
        type: 'paragraph',
        originalPageRef: 'tr. 3',
        dropCap: true,
        viText:
          'Từ nền kinh tế (economy) bắt nguồn từ tiếng Hy Lạp oikonomos, có nghĩa là "người quản lý một hộ gia đình". Thoạt đầu, nguồn gốc này có vẻ khá lạ lẫm. Nhưng trên thực tế, hộ gia đình và nền kinh tế có rất nhiều điểm chung.',
        enText:
          'The word economy comes from the Greek word oikonomos, which means "one who manages a household." At first, this origin might seem peculiar. But in fact, households and economies have much in common.',
      },
      {
        blockId: 'c1-p2',
        sectionId: 'intro',
        type: 'paragraph',
        originalPageRef: 'tr. 3',
        viText:
          'Một hộ gia đình phải đối mặt với nhiều quyết định. Gia đình đó phải quyết định thành viên nào làm công việc gì và mỗi thành viên nhận lại được gì: Ai nấu bữa tối? Ai giặt giũ? Ai được ăn thêm phần tráng miệng trong bữa tối? Ai được quyền chọn chương trình truyền hình để xem? Nói ngắn gọn, hộ gia đình phải phân bổ các nguồn lực khan hiếm (scarce resources) của mình cho các thành viên khác nhau, có tính đến năng lực, nỗ lực và mong muốn của từng người.',
        enText:
          "A household faces many decisions. It must decide which members of the household do which tasks and what each member gets in return: Who cooks dinner? Who does the laundry? Who gets the extra dessert at dinner? Who gets to choose what TV show to watch? In short, the household must allocate its scarce resources among its various members, taking into account each member's abilities, efforts, and desires.",
      },
      {
        blockId: 'c1-p3',
        sectionId: 'intro',
        type: 'paragraph',
        originalPageRef: 'tr. 3–4',
        viText:
          'Giống như một hộ gia đình, xã hội cũng phải đối mặt với nhiều quyết định. Xã hội phải tìm ra cách thức nào đó để quyết định những công việc nào sẽ được thực hiện và ai sẽ là người làm chúng. Xã hội cần một số người trồng lương thực, một số người khác may quần áo, và những người khác nữa thiết kế phần mềm máy tính. Một khi xã hội đã phân bổ con người (cũng như đất đai, nhà xưởng và máy móc) vào các công việc khác nhau, xã hội cũng phải phân bổ sản lượng hàng hóa và dịch vụ do họ sản xuất ra. Xã hội phải quyết định ai sẽ ăn trứng cá tầm và ai sẽ ăn khoai tây; ai sẽ lái xe Ferrari và ai sẽ đi xe buýt.',
        enText:
          'Like a household, a society faces many decisions. A society must find some way to decide what jobs will be done and who will do them. It needs some people to grow food, other people to make clothing, and still others to design computer software. Once society has allocated people (as well as land, buildings, and machines) to various jobs, it must also allocate the output of goods and services they produce. It must decide who will eat caviar and who will eat potatoes. It must decide who will drive a Ferrari and who will take the bus.',
      },
    ],
  },
  {
    digitalPage: 2,
    originalPageRange: 'Nguyên bản tr. 4',
    runningHeaderLeft: 'PHẦN I · NHẬP MÔN',
    runningHeaderRight: 'CHƯƠNG 1 · MƯỜI NGUYÊN LÝ KINH TẾ HỌC',
    sectionId: 'principle-1',
    blocks: [
      {
        blockId: 'c1-def-scarcity',
        sectionId: 'intro',
        type: 'definition',
        originalPageRef: 'tr. 4',
        termId: 'scarcity',
        titleVi: 'Sự khan hiếm (Scarcity)',
        titleEn: 'scarcity',
        viText: 'Bản chất có giới hạn của các nguồn lực trong xã hội.',
        enText: "the limited nature of society's resources",
      },
      {
        blockId: 'c1-p4',
        sectionId: 'intro',
        type: 'paragraph',
        originalPageRef: 'tr. 4',
        viText:
          'Việc quản lý các nguồn lực của xã hội có tầm quan trọng đặc biệt bởi vì các nguồn lực là khan hiếm. Sự khan hiếm (scarcity) có nghĩa là xã hội có nguồn lực hữu hạn và do đó không thể sản xuất tất cả hàng hóa và dịch vụ mà con người mong muốn có được. Cũng giống như mỗi thành viên trong hộ gia đình không thể có được mọi thứ mình muốn, mỗi cá nhân trong xã hội không thể đạt tới mức sống cao nhất mà họ hằng mong ước.',
        enText:
          "The management of society's resources is important because resources are scarce. Scarcity means that society has limited resources and therefore cannot produce all the goods and services people wish to have. Just as each member of a household cannot get everything he or she wants, each individual in a society cannot attain the highest standard of living to which he or she might aspire.",
      },
      {
        blockId: 'c1-def-economics',
        sectionId: 'intro',
        type: 'definition',
        originalPageRef: 'tr. 4',
        termId: 'economics',
        titleVi: 'Kinh tế học (Economics)',
        titleEn: 'economics',
        viText: 'Môn học nghiên cứu cách thức xã hội quản lý các nguồn lực khan hiếm của mình.',
        enText: 'the study of how society manages its scarce resources',
      },
      {
        blockId: 'c1-p5',
        sectionId: 'intro',
        type: 'paragraph',
        originalPageRef: 'tr. 4',
        viText:
          'Kinh tế học (economics) là môn học nghiên cứu cách thức xã hội quản lý các nguồn lực khan hiếm của mình. Trong hầu hết các xã hội, nguồn lực không được phân bổ bởi một nhà độc tài toàn năng mà thông qua hành động tổng hợp của hàng triệu hộ gia đình và doanh nghiệp. Do đó, các nhà kinh tế học nghiên cứu cách con người ra quyết định: họ làm việc bao nhiêu, mua gì, tiết kiệm bao nhiêu và đầu tư khoản tiết kiệm đó như thế nào. Các nhà kinh tế học cũng nghiên cứu cách con người tương tác với nhau. Chẳng hạn, họ xem xét cách vô số người mua và người bán một hàng hóa cùng nhau xác định mức giá bán và sản lượng được bán của hàng hóa đó. Cuối cùng, các nhà kinh tế học phân tích các lực lượng và xu hướng tác động đến toàn bộ nền kinh tế, bao gồm tăng trưởng thu nhập bình quân, tỷ lệ dân số không thể tìm được việc làm và tốc độ gia tăng giá cả.',
        enText:
          'Economics is the study of how society manages its scarce resources. In most societies, resources are allocated not by an all-powerful dictator but through the combined actions of millions of households and firms. Economists therefore study how people make decisions: how much they work, what they buy, how much they save, and how they invest their savings. Economists also study how people interact with one another. For instance, they examine how the multitude of buyers and sellers of a good together determine the price at which the good is sold and the quantity that is sold. Finally, economists analyze forces and trends that affect the economy as a whole, including the growth in average income, the fraction of the population that cannot find work, and the rate at which prices are rising.',
      },
      {
        blockId: 'c1-p6',
        sectionId: 'intro',
        type: 'paragraph',
        originalPageRef: 'tr. 4',
        viText:
          'Việc nghiên cứu kinh tế học có nhiều khía cạnh, nhưng được thống nhất bởi một số tư tưởng trung tâm. Trong chương này, chúng ta xem xét Mười Nguyên lý Kinh tế học. Đừng lo lắng nếu lúc đầu bạn chưa hiểu hết toàn bộ hoặc chưa hoàn toàn bị thuyết phục. Chúng ta sẽ khám phá sâu hơn các tư tưởng này trong những chương sau. Mười nguyên lý được giới thiệu tại đây nhằm mang lại cho bạn cái nhìn tổng quan về bản chất của kinh tế học. Hãy xem chương này như một "phần giới thiệu trước những nội dung hấp dẫn sắp tới".',
        enText:
          'The study of economics has many facets, but it is unified by several central ideas. In this chapter, we look at Ten Principles of Economics. Don’t worry if you don’t understand them all at first or if you aren’t completely convinced. We will explore these ideas more fully in later chapters. The ten principles are introduced here to give you an overview of what economics is all about. Consider this chapter a "preview of coming attractions."',
      },
      {
        blockId: 'c1-sec1-hdr',
        sectionId: 'how-people-make-decisions',
        type: 'section_header',
        originalPageRef: 'tr. 4',
        titleVi: 'Con người ra quyết định như thế nào',
        titleEn: 'How People Make Decisions',
        viText: 'Con người ra quyết định như thế nào',
        enText: 'How People Make Decisions',
      },
      {
        blockId: 'c1-sec1-intro',
        sectionId: 'how-people-make-decisions',
        type: 'paragraph',
        originalPageRef: 'tr. 4',
        viText:
          'Không có gì bí ẩn về bản chất của một nền kinh tế. Dù chúng ta đang nói về nền kinh tế của Los Angeles, của Hoa Kỳ hay của cả thế giới, một nền kinh tế chỉ đơn giản là một tập hợp những con người giao dịch, ứng xử với nhau trong tiến trình đời sống thường nhật. Vì hành vi của một nền kinh tế phản ánh hành vi của các cá nhân cấu thành nên nền kinh tế đó, chúng ta bắt đầu việc nghiên cứu kinh tế học bằng bốn nguyên lý về việc ra quyết định của cá nhân.',
        enText:
          'There is no mystery to what an economy is. Whether we are talking about the economy of Los Angeles, the United States, or the whole world, an economy is just a group of people dealing with one another as they go about their lives. Because the behavior of an economy reflects the behavior of the individuals who make up the economy, we begin our study of economics with four principles of individual decision making.',
      },
      {
        blockId: 'c1-pr1-hdr',
        sectionId: 'principle-1',
        type: 'subsection_header',
        originalPageRef: 'tr. 4',
        titleVi: 'Nguyên lý 1: Con người đối mặt với sự đánh đổi',
        titleEn: 'Principle 1: People Face Trade-offs',
        viText: 'Nguyên lý 1: Con người đối mặt với sự đánh đổi',
        enText: 'Principle 1: People Face Trade-offs',
      },
      {
        blockId: 'c1-pr1-p1',
        sectionId: 'principle-1',
        type: 'paragraph',
        originalPageRef: 'tr. 4',
        viText:
          'Có thể bạn đã từng nghe câu ngạn ngữ cổ: "Chẳng có thứ gì gọi là bữa trưa miễn phí cả." Bỏ qua vấn đề ngữ pháp thông tục, câu ngạn ngữ này chứa đựng nhiều chân lý. Để có được một thứ mà chúng ta ưa thích, thông thường chúng ta phải từ bỏ một thứ khác mà mình cũng ưa thích. Việc ra quyết định đòi hỏi phải đánh đổi (trade-off) mục tiêu này để lấy mục tiêu khác.',
        enText:
          'You may have heard the old saying, "There ain’t no such thing as a free lunch." Grammar aside, there is much truth to this adage. To get one thing that we like, we usually have to give up another thing that we like. Making decisions requires trading off one goal against another.',
      },
      {
        blockId: 'c1-pr1-p2',
        sectionId: 'principle-1',
        type: 'paragraph',
        originalPageRef: 'tr. 4',
        viText:
          'Hãy xem xét một sinh viên phải quyết định phân bổ nguồn lực quý giá nhất của mình — đó là thời gian. Cô ấy có thể dành toàn bộ thời gian để học kinh tế học, dành toàn bộ để học tâm lý học, hoặc chia quỹ thời gian giữa hai môn học. Với mỗi giờ học môn này, cô phải từ bỏ một giờ lẽ ra có thể dùng để học môn kia. Và với mỗi giờ dành cho việc học, cô phải từ bỏ một giờ lẽ ra có thể dùng để ngủ trưa, đạp xe, xem truyền hình hoặc làm việc bán thời gian để kiếm thêm tiền tiêu vặt.',
        enText:
          'Consider a student who must decide how to allocate her most valuable resource—her time. She can spend all her time studying economics, spend all of it studying psychology, or divide it between the two fields. For every hour she studies one subject, she gives up an hour she could have used studying the other. And for every hour she spends studying, she gives up an hour that she could have spent napping, bike riding, watching TV, or working at her part-time job for some extra spending money.',
      },
      {
        blockId: 'c1-pr1-p3',
        sectionId: 'principle-1',
        type: 'paragraph',
        originalPageRef: 'tr. 4',
        viText:
          'Hoặc hãy xét các bậc cha mẹ đang quyết định cách chi tiêu thu nhập gia đình. Họ có thể mua thực phẩm, quần áo hoặc đi nghỉ mát cùng gia đình. Hoặc họ có thể tiết kiệm một phần thu nhập gia đình cho tuổi hưu hay cho việc học đại học của con cái. Khi họ chọn chi thêm một đô-la cho một trong những hàng hóa này, họ có ít hơn một đô-la để chi tiêu cho một hàng hóa khác.',
        enText:
          'Or consider parents deciding how to spend their family income. They can buy food, clothing, or a family vacation. Or they can save some of the family income for retirement or the children’s college education. When they choose to spend an extra dollar on one of these goods, they have one less dollar to spend on some other good.',
      },
    ],
  },
  {
    digitalPage: 3,
    originalPageRange: 'Nguyên bản tr. 5',
    runningHeaderLeft: 'CHƯƠNG 1 · MƯỜI NGUYÊN LÝ KINH TẾ HỌC',
    runningHeaderRight: 'PHẦN I · NHẬP MÔN',
    sectionId: 'principle-1',
    blocks: [
      {
        blockId: 'c1-pr1-p4',
        sectionId: 'principle-1',
        type: 'paragraph',
        originalPageRef: 'tr. 5',
        viText:
          'Khi con người tập hợp thành các xã hội, họ đối mặt với những dạng đánh đổi khác nhau. Một sự đánh đổi kinh điển là giữa "súng đạn và bơ sữa" (guns and butter). Xã hội càng chi nhiều cho quốc phòng (súng đạn) để bảo vệ bờ cõi trước các thế lực xâm lược nước ngoài, thì xã hội càng có thể chi ít đi cho hàng tiêu dùng (bơ sữa) nhằm nâng cao mức sống ở trong nước. Một sự đánh đổi quan trọng khác trong xã hội hiện đại là giữa một môi trường trong sạch và một mức thu nhập cao. Các đạo luật buộc doanh nghiệp phải cắt giảm ô nhiễm làm tăng chi phí sản xuất hàng hóa và dịch vụ. Vì chi phí cao hơn, các doanh nghiệp này rốt cuộc thu được lợi nhuận nhỏ hơn, trả lương thấp hơn, tính giá bán cao hơn, hoặc là sự kết hợp của cả ba yếu tố này. Như vậy, trong khi các quy định về ô nhiễm mang lại lợi ích là một môi trường sạch hơn và sức khỏe được cải thiện đi kèm, thì các quy định đó đi kèm với cái giá là làm giảm thu nhập của chủ sở hữu, người lao động và khách hàng của các doanh nghiệp chịu sự điều tiết.',
        enText:
          'When people are grouped into societies, they face different kinds of trade-offs. One classic trade-off is between "guns and butter." The more a society spends on national defense (guns) to protect its shores from foreign aggressors, the less it can spend on consumer goods (butter) to raise the standard of living at home. Also important in modern society is the trade-off between a clean environment and a high level of income. Laws that require firms to reduce pollution raise the cost of producing goods and services. Because of the higher costs, these firms end up earning smaller profits, paying lower wages, charging higher prices, or some combination of these three. Thus, while pollution regulations yield the benefit of a cleaner environment and the improved health that comes with it, the regulations come at the cost of reducing the incomes of the regulated firms’ owners, workers, and customers.',
      },
      {
        blockId: 'c1-def-efficiency',
        sectionId: 'principle-1',
        type: 'definition',
        originalPageRef: 'tr. 5',
        termId: 'efficiency',
        titleVi: 'Tính hiệu quả (Efficiency)',
        titleEn: 'efficiency',
        viText: 'Đặc tính của xã hội khi thu được lợi ích tối đa từ các nguồn lực khan hiếm của mình.',
        enText: 'the property of society getting the most it can from its scarce resources',
      },
      {
        blockId: 'c1-def-equality',
        sectionId: 'principle-1',
        type: 'definition',
        originalPageRef: 'tr. 5',
        termId: 'equality',
        titleVi: 'Tính công bằng / Bình đẳng (Equality)',
        titleEn: 'equality',
        viText: 'Đặc tính phân phối đồng đều sự thịnh vượng kinh tế giữa các thành viên trong xã hội.',
        enText: 'the property of distributing economic prosperity uniformly among the members of society',
      },
      {
        blockId: 'c1-pr1-p5',
        sectionId: 'principle-1',
        type: 'paragraph',
        originalPageRef: 'tr. 5',
        viText:
          'Một sự đánh đổi khác mà xã hội phải đối mặt là giữa tính hiệu quả (efficiency) và tính công bằng / bình đẳng (equality). Tính hiệu quả nghĩa là xã hội đang thu được những lợi ích tối đa từ các nguồn lực khan hiếm của mình. Tính công bằng nghĩa là những lợi ích đó được phân phối đồng đều giữa các thành viên trong xã hội. Nói cách khác, hiệu quả đề cập đến kích thước của chiếc bánh kinh tế, còn công bằng đề cập đến cách thức chiếc bánh đó được chia thành từng phần riêng biệt.',
        enText:
          'Another trade-off society faces is between efficiency and equality. Efficiency means that society is getting the maximum benefits from its scarce resources. Equality means that those benefits are distributed uniformly among society’s members. In other words, efficiency refers to the size of the economic pie, and equality refers to how the pie is divided into individual slices.',
      },
      {
        blockId: 'c1-pr1-p6',
        sectionId: 'principle-1',
        type: 'paragraph',
        originalPageRef: 'tr. 5',
        viText:
          'Khi các chính sách của chính phủ được thiết kế, hai mục tiêu này thường xung đột với nhau. Chẳng hạn, hãy xem xét các chính sách hướng tới việc bình đẳng hóa phân phối phúc lợi kinh tế. Một số chính sách, như hệ thống phúc lợi xã hội hay bảo hiểm thất nghiệp, nỗ lực giúp đỡ những thành viên túng thiếu nhất trong xã hội. Những chính sách khác, như thuế thu nhập cá nhân, yêu cầu những người thành đạt về mặt tài chính đóng góp nhiều hơn những người khác để hỗ trợ chính phủ. Mặc dù đạt được sự công bằng lớn hơn, các chính sách này lại làm giảm tính hiệu quả. Khi chính phủ tái phân phối thu nhập từ người giàu sang người nghèo, chính sách đó làm giảm phần thưởng cho việc làm việc chăm chỉ; hệ quả là con người làm việc ít hơn và sản xuất ra ít hàng hóa và dịch vụ hơn. Nói cách khác, khi chính phủ cố gắng cắt chiếc bánh kinh tế thành những lát bằng nhau hơn, chiếc bánh sẽ trở nên nhỏ đi.',
        enText:
          'When government policies are designed, these two goals often conflict. Consider, for instance, policies aimed at equalizing the distribution of economic well-being. Some of these policies, such as the welfare system or unemployment insurance, try to help the members of society who are most in need. Others, such as the individual income tax, ask the financially successful to contribute more than others to support the government. While achieving greater equality, these policies reduce efficiency. When the government redistributes income from the rich to the poor, it reduces the reward for working hard; as a result, people work less and produce fewer goods and services. In other words, when the government tries to cut the economic pie into more equal slices, the pie gets smaller.',
      },
      {
        blockId: 'c1-pr1-p7',
        sectionId: 'principle-1',
        type: 'paragraph',
        originalPageRef: 'tr. 5',
        viText:
          'Việc nhận thức rằng con người đối mặt với sự đánh đổi tự thân nó không cho chúng ta biết họ sẽ hay nên đưa ra quyết định nào. Một sinh viên không nên từ bỏ việc học tâm lý học chỉ vì làm vậy sẽ tăng thêm thời gian dành cho việc học kinh tế học. Xã hội không nên ngừng bảo vệ môi trường chỉ vì các quy định môi trường làm giảm mức sống vật chất của chúng ta. Người nghèo không nên bị bỏ mặc chỉ vì việc giúp đỡ họ làm méo mó động cơ làm việc. Tuy nhiên, con người chỉ có thể đưa ra những quyết định sáng suốt nếu họ hiểu rõ các phương án lựa chọn sẵn có trước mắt mình. Do đó, việc nghiên cứu kinh tế học của chúng ta bắt đầu bằng việc thừa nhận những sự đánh đổi của cuộc sống.',
        enText:
          'Recognizing that people face trade-offs does not by itself tell us what decisions they will or should make. A student should not abandon the study of psychology just because doing so would increase the time available for the study of economics. Society should not stop protecting the environment just because environmental regulations reduce our material standard of living. The poor should not be ignored just because helping them distorts work incentives. Nonetheless, people are likely to make good decisions only if they understand the options they have available. Our study of economics, therefore, starts by acknowledging life’s trade-offs.',
      },
    ],
  },
  {
    digitalPage: 4,
    originalPageRange: 'Nguyên bản tr. 5–6',
    runningHeaderLeft: 'PHẦN I · NHẬP MÔN',
    runningHeaderRight: 'CHƯƠNG 1 · MƯỜI NGUYÊN LÝ KINH TẾ HỌC',
    sectionId: 'principle-2',
    blocks: [
      {
        blockId: 'c1-pr2-hdr',
        sectionId: 'principle-2',
        type: 'subsection_header',
        originalPageRef: 'tr. 5',
        titleVi: 'Nguyên lý 2: Chi phí của một thứ là cái mà bạn từ bỏ để có được nó',
        titleEn: 'Principle 2: The Cost of Something Is What You Give Up to Get It',
        viText: 'Nguyên lý 2: Chi phí của một thứ là cái mà bạn từ bỏ để có được nó',
        enText: 'Principle 2: The Cost of Something Is What You Give Up to Get It',
      },
      {
        blockId: 'c1-pr2-p1',
        sectionId: 'principle-2',
        type: 'paragraph',
        originalPageRef: 'tr. 5',
        viText:
          'Bởi vì con người đối mặt với các sự đánh đổi, việc ra quyết định đòi hỏi phải so sánh chi phí và lợi ích của các phương án hành động thay thế nhau. Tuy nhiên, trong nhiều trường hợp, chi phí của một hành động không hiển nhiên như vẻ bề ngoài ban đầu của nó.',
        enText:
          'Because people face trade-offs, making decisions requires comparing the costs and benefits of alternative courses of action. In many cases, however, the cost of an action is not as obvious as it might first appear.',
      },
      {
        blockId: 'c1-pr2-p2',
        sectionId: 'principle-2',
        type: 'paragraph',
        originalPageRef: 'tr. 5',
        viText:
          'Hãy xem xét quyết định theo học đại học. Lợi ích chính là sự làm giàu tri thức và một cuộc đời với những cơ hội việc làm tốt hơn. Nhưng chi phí là gì? Để trả lời câu hỏi này, bạn có thể dễ dàng cộng dồn số tiền chi cho học phí, sách vở, tiền thuê phòng và tiền ăn uống. Tuy nhiên, tổng số tiền này không thực sự phản ánh đầy đủ những gì bạn từ bỏ để theo học một năm đại học.',
        enText:
          'Consider the decision to go to college. The main benefits are intellectual enrichment and a lifetime of better job opportunities. But what are the costs? To answer this question, you might be tempted to add up the money you spend on tuition, books, room, and board. Yet this total does not truly represent what you give up to spend a year in college.',
      },
      {
        blockId: 'c1-pr2-p3',
        sectionId: 'principle-2',
        type: 'paragraph',
        originalPageRef: 'tr. 5–6',
        viText:
          'Có hai vấn đề với phép tính này. Thứ nhất, phép tính đó bao gồm một số khoản vốn không thực sự là chi phí của việc học đại học. Ngay cả khi bạn nghỉ học, bạn vẫn cần một chỗ để ngủ và thức ăn để ăn. Tiền phòng và tiền ăn chỉ là chi phí của việc học đại học ở phần chênh lệch mà chúng đắt đỏ hơn ở trường đại học so với những nơi khác. Thứ hai, phép tính này bỏ qua chi phí lớn nhất của việc học đại học — đó là thời gian của bạn. Khi bạn dành một năm để nghe giảng, đọc giáo trình và viết tiểu luận, bạn không thể dùng khoảng thời gian đó để đi làm kiếm tiền. Đối với phần lớn sinh viên, khoản thu nhập bị bỏ lỡ để đi học là khoản chi phí đơn lẻ lớn nhất cho việc học tập của họ.',
        enText:
          'There are two problems with this calculation. First, it includes some things that are not really costs of going to college. Even if you quit school, you need a place to sleep and food to eat. Room and board are costs of going to college only to the extent that they are more expensive at college than elsewhere. Second, this calculation ignores the largest cost of going to college—your time. When you spend a year listening to lectures, reading textbooks, and writing papers, you cannot spend that time working at a job. For most students, the earnings given up to attend school are the largest single cost of their education.',
      },
      {
        blockId: 'c1-def-oppcost',
        sectionId: 'principle-2',
        type: 'definition',
        originalPageRef: 'tr. 6',
        termId: 'opportunity-cost',
        titleVi: 'Chi phí cơ hội (Opportunity cost)',
        titleEn: 'opportunity cost',
        viText: 'Bất cứ thứ gì phải từ bỏ để có được một món đồ nào đó.',
        enText: 'whatever must be given up to obtain some item',
      },
      {
        blockId: 'c1-pr2-p4',
        sectionId: 'principle-2',
        type: 'paragraph',
        originalPageRef: 'tr. 6',
        viText:
          'Chi phí cơ hội (opportunity cost) của một thứ là những gì bạn phải từ bỏ để có được thứ đó. Khi đưa ra bất kỳ quyết định nào, người ra quyết định cần nhận thức rõ các chi phí cơ hội đi kèm với mỗi hành động khả dĩ. Trên thực tế, họ thường nhận thức được điều này. Các vận động viên đại học có thể kiếm hàng triệu đô-la nếu họ bỏ học để thi đấu thể thao chuyên nghiệp đều hiểu rất rõ rằng chi phí cơ hội của việc học đại học đối với họ là cực kỳ cao. Không có gì đáng ngạc nhiên khi họ thường quyết định rằng lợi ích của một tấm bằng đại học không tương xứng với cái giá phải trả đó.',
        enText:
          'The opportunity cost of an item is what you give up to get that item. When making any decision, decision makers should be aware of the opportunity costs that accompany each possible action. In fact, they usually are. College athletes who can earn millions if they drop out of school and play professional sports are well aware that their opportunity cost of college is very high. It is not surprising that they often decide that the benefit of a college education is not worth the cost.',
      },
    ],
  },
  {
    digitalPage: 5,
    originalPageRange: 'Nguyên bản tr. 6–7',
    runningHeaderLeft: 'CHƯƠNG 1 · MƯỜI NGUYÊN LÝ KINH TẾ HỌC',
    runningHeaderRight: 'PHẦN I · NHẬP MÔN',
    sectionId: 'principle-3',
    blocks: [
      {
        blockId: 'c1-pr3-hdr',
        sectionId: 'principle-3',
        type: 'subsection_header',
        originalPageRef: 'tr. 6',
        titleVi: 'Nguyên lý 3: Con người duy lý suy nghĩ tại điểm cận biên',
        titleEn: 'Principle 3: Rational People Think at the Margin',
        viText: 'Nguyên lý 3: Con người duy lý suy nghĩ tại điểm cận biên',
        enText: 'Principle 3: Rational People Think at the Margin',
      },
      {
        blockId: 'c1-def-rational',
        sectionId: 'principle-3',
        type: 'definition',
        originalPageRef: 'tr. 6',
        termId: 'rational-people',
        titleVi: 'Con người duy lý (Rational people)',
        titleEn: 'rational people',
        viText: 'Những người làm hết sức mình một cách có hệ thống và có mục đích để đạt được mục tiêu của họ.',
        enText: 'people who systematically and purposefully do the best they can to achieve their objectives',
      },
      {
        blockId: 'c1-pr3-p1',
        sectionId: 'principle-3',
        type: 'paragraph',
        originalPageRef: 'tr. 6',
        viText:
          'Các nhà kinh tế học thường giả định rằng con người là duy lý. Con người duy lý (rational people) hành động một cách có hệ thống và có mục đích, nỗ lực tối đa trong khả năng để đạt được mục tiêu của mình dựa trên các cơ hội sẵn có. Khi học kinh tế học, bạn sẽ bắt gặp các doanh nghiệp quyết định thuê bao nhiêu công nhân và sản xuất, tiêu thụ bao nhiêu sản phẩm để tối đa hóa lợi nhuận. Bạn cũng sẽ bắt gặp các cá nhân quyết định dành bao nhiêu thời gian để làm việc và dùng thu nhập kiếm được để mua những hàng hóa, dịch vụ nào nhằm đạt mức độ thỏa mãn cao nhất có thể.',
        enText:
          'Economists normally assume that people are rational. Rational people systematically and purposefully do the best they can to achieve their objectives, given the available opportunities. As you study economics, you will encounter firms that decide how many workers to hire and how much of their product to manufacture and sell to maximize profits. You will also encounter individuals who decide how much time to spend working and what goods and services to buy with the resulting income to achieve the highest possible level of satisfaction.',
      },
      {
        blockId: 'c1-def-marginal',
        sectionId: 'principle-3',
        type: 'definition',
        originalPageRef: 'tr. 6',
        termId: 'marginal-change',
        titleVi: 'Thay đổi cận biên (Marginal change)',
        titleEn: 'marginal change',
        viText: 'Một sự điều chỉnh tăng thêm nhỏ bé đối với một kế hoạch hành động hiện có.',
        enText: 'a small incremental adjustment to a plan of action',
      },
      {
        blockId: 'c1-pr3-p2',
        sectionId: 'principle-3',
        type: 'paragraph',
        originalPageRef: 'tr. 6',
        viText:
          'Con người duy lý hiểu rằng các quyết định trong cuộc sống hiếm khi chỉ có trắng hoặc đen mà thường mang những sắc thái xám. Vào giờ ăn tối, quyết định bạn phải đối mặt không phải là giữa nhịn đói hay ăn uống vô độ, mà là có nên xúc thêm một thìa khoai tây nghiền nữa hay không. Khi kỳ thi cận kề, quyết định của bạn không phải là bỏ bê hoàn toàn hay học suốt 24 giờ mỗi ngày, mà là có nên dành thêm một giờ để ôn lại bài ghi chép thay vì xem truyền hình hay không. Các nhà kinh tế học dùng thuật ngữ thay đổi cận biên (marginal change) để mô tả một sự điều chỉnh tăng thêm nhỏ bé đối với kế hoạch hành động hiện có. Hãy nhớ rằng margin có nghĩa là "đường biên" hay "mép", vì vậy những thay đổi cận biên là những điều chỉnh xoay quanh phần biên của điều bạn đang làm. Con người duy lý thường ra quyết định bằng cách so sánh lợi ích cận biên (marginal benefits) và chi phí cận biên (marginal costs).',
        enText:
          'Rational people know that decisions in life are rarely black and white but usually involve shades of gray. At dinnertime, the decision you face is not between fasting or eating like a pig but whether to take that extra spoonful of mashed potatoes. When exams roll around, your decision is not between blowing them off or studying 24 hours a day but whether to spend an extra hour reviewing your notes instead of watching TV. Economists use the term marginal change to describe a small incremental adjustment to an existing plan of action. Keep in mind that margin means "edge," so marginal changes are adjustments around the edges of what you are doing. Rational people often make decisions by comparing marginal benefits and marginal costs.',
      },
      {
        blockId: 'c1-pr3-p3',
        sectionId: 'principle-3',
        type: 'paragraph',
        originalPageRef: 'tr. 6',
        viText:
          'Ví dụ, hãy xem xét một hãng hàng không đang quyết định mức giá vé bán cho hành khách bay theo diện chờ (standby). Giả sử chi phí cho một chuyến bay bằng máy bay 200 chỗ ngồi xuyên nước Mỹ là 100.000 đô-la. Trong trường hợp này, chi phí bình quân (average cost) của mỗi ghế là 100.000 đô-la / 200 = 500 đô-la. Người ta có thể vội kết luận rằng hãng hàng không không bao giờ nên bán một tấm vé với giá dưới 500 đô-la. Thực tế, một hãng hàng không duy lý thường có thể tìm ra cách gia tăng lợi nhuận bằng cách tư duy tại điểm cận biên. Hãy tưởng tượng một chiếc máy bay sắp cất cánh với mười ghế còn trống, và một hành khách chờ ở cổng sẵn sàng trả 300 đô-la cho một chỗ ngồi. Hãng hàng không có nên bán tấm vé đó không? Tất nhiên là nên. Nếu máy bay còn ghế trống, chi phí để chở thêm một hành khách là cực kỳ nhỏ. Mặc dù chi phí bình quân cho một hành khách bay là 500 đô-la, chi phí cận biên chỉ đơn thuần là giá của gói đậu phộng và lon nước ngọt mà hành khách tăng thêm đó sẽ tiêu thụ. Chừng nào hành khách chờ sẵn sàng trả cao hơn chi phí cận biên, việc bán vé vẫn mang lại lợi nhuận.',
        enText:
          'For example, consider an airline deciding how much to charge passengers who fly standby. Suppose that flying a 200-seat plane across the United States costs the airline $100,000. In this case, the average cost of each seat is $100,000/200, which is $500. One might be tempted to conclude that the airline should never sell a ticket for less than $500. Actually, a rational airline can often find ways to raise its profits by thinking at the margin. Imagine that a plane is about to take off with ten empty seats, and a standby passenger waiting at the gate will pay $300 for a seat. Should the airline sell the ticket? Of course it should. If the plane has empty seats, the cost of adding one more passenger is tiny. Although the average cost of flying a passenger is $500, the marginal cost is merely the cost of the bag of peanuts and can of soda that the extra passenger will consume. As long as the standby passenger pays more than the marginal cost, selling the ticket is profitable.',
      },
      {
        blockId: 'c1-pr3-p4',
        sectionId: 'principle-3',
        type: 'paragraph',
        originalPageRef: 'tr. 6–7',
        viText:
          'Việc ra quyết định tại điểm cận biên có thể giúp giải thích một số hiện tượng kinh tế tưởng chừng khó hiểu. Đây là một câu hỏi kinh điển: Tại sao nước lại rẻ đến thế, trong khi kim cương lại đắt đỏ như vậy? Con người cần nước để sinh tồn, trong khi kim cương là thứ không thiết yếu; nhưng vì lý do nào đó, người ta sẵn lòng trả cho một viên kim cương nhiều tiền hơn hẳn so với một cốc nước. Nguyên nhân nằm ở chỗ sự sẵn lòng chi trả của một người cho một hàng hóa dựa trên lợi ích cận biên mà một đơn vị tăng thêm của hàng hóa đó mang lại. Lợi ích cận biên, đến lượt nó, phụ thuộc vào việc người đó hiện đã có bao nhiêu đơn vị hàng hóa ấy. Nước rất thiết yếu, nhưng lợi ích cận biên của một cốc nước tăng thêm là nhỏ bé bởi vì nước vốn dồi dào. Ngược lại, không ai cần kim cương để sống sót, nhưng vì kim cương quá khan hiếm nên con người đánh giá lợi ích cận biên của một viên kim cương tăng thêm là rất lớn.',
        enText:
          "Marginal decision making can help explain some otherwise puzzling economic phenomena. Here is a classic question: Why is water so cheap, while diamonds are so expensive? Humans need water to survive, while diamonds are unnecessary; but for some reason, people are willing to pay much more for a diamond than for a cup of water. The reason is that a person's willingness to pay for a good is based on the marginal benefit that an extra unit of the good would yield. The marginal benefit, in turn, depends on how many units a person already has. Water is essential, but the marginal benefit of an extra cup is small because water is plentiful. By contrast, no one needs diamonds to survive, but because diamonds are so rare, people consider the marginal benefit of an extra diamond to be large.",
      },
      {
        blockId: 'c1-pr3-p5',
        sectionId: 'principle-3',
        type: 'paragraph',
        originalPageRef: 'tr. 7',
        viText:
          'Một người ra quyết định duy lý sẽ thực hiện một hành động khi và chỉ khi lợi ích cận biên của hành động đó vượt quá chi phí cận biên. Nguyên lý này có thể giải thích vì sao các hãng hàng không sẵn sàng bán vé thấp hơn chi phí bình quân và vì sao con người sẵn sàng trả tiền cho kim cương cao hơn cho nước. Có thể mất một thời gian để làm quen với logic của tư duy cận biên, nhưng việc học kinh tế học sẽ mang đến cho bạn nhiều cơ hội để thực hành lối tư duy này.',
        enText:
          'A rational decision maker takes an action if and only if the marginal benefit of the action exceeds the marginal cost. This principle can explain why airlines are willing to sell a ticket below average cost and why people are willing to pay more for diamonds than for water. It can take some time to get used to the logic of marginal thinking, but the study of economics will give you ample opportunity to practice.',
      },
    ],
  },
  {
    digitalPage: 6,
    originalPageRange: 'Nguyên bản tr. 7–8',
    runningHeaderLeft: 'PHẦN I · NHẬP MÔN',
    runningHeaderRight: 'CHƯƠNG 1 · MƯỜI NGUYÊN LÝ KINH TẾ HỌC',
    sectionId: 'principle-4',
    blocks: [
      {
        blockId: 'c1-pr4-hdr',
        sectionId: 'principle-4',
        type: 'subsection_header',
        originalPageRef: 'tr. 7',
        titleVi: 'Nguyên lý 4: Con người phản ứng với các động cơ khuyến khích',
        titleEn: 'Principle 4: People Respond to Incentives',
        viText: 'Nguyên lý 4: Con người phản ứng với các động cơ khuyến khích',
        enText: 'Principle 4: People Respond to Incentives',
      },
      {
        blockId: 'c1-def-incentive',
        sectionId: 'principle-4',
        type: 'definition',
        originalPageRef: 'tr. 7',
        termId: 'incentive',
        titleVi: 'Động cơ khuyến khích (Incentive)',
        titleEn: 'incentive',
        viText: 'Thứ gì đó thúc đẩy một người hành động.',
        enText: 'something that induces a person to act',
      },
      {
        blockId: 'c1-pr4-p1',
        sectionId: 'principle-4',
        type: 'paragraph',
        originalPageRef: 'tr. 7',
        viText:
          'Động cơ khuyến khích (incentive) là thứ gì đó thúc đẩy một người hành động, chẳng hạn như viễn cảnh bị trừng phạt hoặc được khen thưởng. Bởi vì con người duy lý ra quyết định bằng cách so sánh chi phí và lợi ích, nên họ phản ứng với các động cơ khuyến khích. Bạn sẽ thấy động cơ khuyến khích đóng vai trò trung tâm trong việc nghiên cứu kinh tế học. Một nhà kinh tế học thậm chí đã đi xa đến mức đề xuất rằng toàn bộ lĩnh vực này có thể được tóm gọn đơn giản là: "Con người phản ứng với các động cơ khuyến khích. Phần còn lại chỉ là lời bình giải."',
        enText:
          'An incentive is something that induces a person to act, such as the prospect of a punishment or a reward. Because rational people make decisions by comparing costs and benefits, they respond to incentives. You will see that incentives play a central role in the study of economics. One economist went so far as to suggest that the entire field could be summarized simply: "People respond to incentives. The rest is commentary."',
      },
      {
        blockId: 'c1-pr4-p2',
        sectionId: 'principle-4',
        type: 'paragraph',
        originalPageRef: 'tr. 7',
        viText:
          'Các động cơ khuyến khích giữ vai trò then chốt khi phân tích cách thức thị trường vận hành. Ví dụ, khi giá táo tăng lên, người tiêu dùng quyết định ăn ít táo lại. Đồng thời, các vườn táo quyết định thuê thêm nhân công và thu hoạch nhiều táo hơn. Nói cách khác, mức giá cao hơn trên thị trường tạo ra động cơ khuyến khích để người mua tiêu dùng ít đi và tạo ra động cơ khuyến khích để người bán sản xuất nhiều hơn. Như chúng ta sẽ thấy, ảnh hưởng của giá cả lên hành vi của người tiêu dùng và nhà sản xuất có ý nghĩa quyết định đối với cách một nền kinh tế thị trường phân bổ các nguồn lực khan hiếm.',
        enText:
          'Incentives are crucial to analyzing how markets work. For example, when the price of an apple rises, people decide to eat fewer apples. At the same time, apple orchards decide to hire more workers and harvest more apples. In other words, a higher price in a market provides an incentive for buyers to consume less and an incentive for sellers to produce more. As we will see, the influence of prices on the behavior of consumers and producers is crucial for how a market economy allocates scarce resources.',
      },
      {
        blockId: 'c1-pr4-p3',
        sectionId: 'principle-4',
        type: 'paragraph',
        originalPageRef: 'tr. 7',
        viText:
          'Các nhà hoạch định chính sách công không bao giờ được phép quên yếu tố động cơ khuyến khích: Nhiều chính sách làm thay đổi chi phí hoặc lợi ích mà người dân đối mặt, và do đó làm thay đổi hành vi của họ. Chẳng hạn, một sắc thuế đánh vào xăng dầu khuyến khích người dân lái những chiếc xe nhỏ hơn và tiết kiệm nhiên liệu hơn. Đó là một lý do khiến người dân ở châu Âu — nơi thuế xăng dầu cao — lái xe nhỏ hơn so với tại Hoa Kỳ — nơi thuế xăng dầu thấp. Thuế xăng dầu cũng khuyến khích mọi người đi chung xe, sử dụng phương tiện giao thông công cộng và sống gần nơi làm việc hơn. Nếu mức thuế đủ lớn, nhiều người hơn sẽ chuyển sang lái xe lai (hybrid), và nếu thuế đủ cao nữa, họ sẽ chuyển sang xe điện.',
        enText:
          'Public policymakers should never forget about incentives: Many policies change the costs or benefits that people face and, therefore, alter their behavior. A tax on gasoline, for instance, encourages people to drive smaller, more fuel-efficient cars. That is one reason people drive smaller cars in Europe, where gasoline taxes are high, than in the United States, where gasoline taxes are low. A gasoline tax also encourages people to carpool, take public transportation, and live closer to where they work. If the tax were larger, more people would be driving hybrid cars, and if it were large enough, they would switch to electric cars.',
      },
      {
        blockId: 'c1-pr4-p4',
        sectionId: 'principle-4',
        type: 'paragraph',
        originalPageRef: 'tr. 7',
        viText:
          'Khi các nhà hoạch định chính sách thất bại trong việc cân nhắc xem chính sách của họ tác động ra sao đến các động cơ khuyến khích, họ thường gánh chịu những hệ quả ngoài ý muốn (unintended consequences). Ví dụ, hãy xét chính sách công về an toàn ô tô. Ngày nay tất cả ô tô đều có dây đai an toàn, nhưng 50 năm trước thì không. Vào thập niên 1960, cuốn sách Unsafe at Any Speed (Không an toàn ở mọi tốc độ) của Ralph Nader đã khơi dậy mối quan ngại sâu sắc của công chúng về an toàn xe hơi. Quốc hội Mỹ đã phản ứng bằng các đạo luật bắt buộc trang bị dây đai an toàn như thiết bị tiêu chuẩn trên các xe hơi mới.',
        enText:
          "When policymakers fail to consider how their policies affect incentives, they often end up with unintended consequences. For example, consider public policy regarding auto safety. Today, all cars have seat belts, but this was not true 50 years ago. In the 1960s, Ralph Nader's book Unsafe at Any Speed generated much public concern over auto safety. Congress responded with laws requiring seat belts as standard equipment on new cars.",
      },
      {
        blockId: 'c1-pr4-p5',
        sectionId: 'principle-4',
        type: 'paragraph',
        originalPageRef: 'tr. 7',
        viText:
          'Đạo luật về dây đai an toàn tác động đến an toàn giao thông như thế nào? Tác động trực tiếp rất rõ ràng: Khi một người thắt dây an toàn, xác suất sống sót trong một vụ tai nạn xe hơi tăng lên. Nhưng câu chuyện chưa dừng lại ở đó bởi vì đạo luật này cũng tác động đến hành vi thông qua việc làm thay đổi động cơ khuyến khích. Hành vi liên quan ở đây là tốc độ và sự cẩn trọng khi tài xế điều khiển xe. Lái xe chậm rãi và cẩn thận rất tốn kém vì tiêu tốn thời gian và sức lực của người lái. Khi quyết định lái xe an toàn ở mức độ nào, con người duy lý — có thể một cách vô thức — so sánh lợi ích cận biên từ việc lái xe an toàn hơn với chi phí cận biên của việc đó. Kết quả là họ lái xe chậm hơn và cẩn thận hơn khi lợi ích của việc tăng thêm an toàn là cao. Ví dụ, khi mặt đường đóng băng trơn trượt, mọi người lái xe tập trung hơn và ở tốc độ thấp hơn so với khi đường sá thông thoáng.',
        enText:
          "How does a seat belt law affect auto safety? The direct effect is obvious: When a person wears a seat belt, the probability of surviving an auto accident rises. But that's not the end of the story because the law also affects behavior by altering incentives. The relevant behavior here is the speed and care with which drivers operate their cars. Driving slowly and carefully is costly because it uses the driver's time and energy. When deciding how safely to drive, rational people compare, perhaps unconsciously, the marginal benefit from safer driving to the marginal cost. As a result, they drive more slowly and carefully when the benefit of increased safety is high. For example, when road conditions are icy, people drive more attentively and at lower speeds than they do when road conditions are clear.",
      },
      {
        blockId: 'c1-pr4-p6',
        sectionId: 'principle-4',
        type: 'paragraph',
        originalPageRef: 'tr. 7–8',
        viText:
          'Hãy xem luật bắt buộc thắt dây an toàn làm thay đổi phép tính chi phí – lợi ích của người lái xe ra sao. Dây an toàn khiến các vụ tai nạn trở nên ít tốn kém hơn vì chúng làm giảm khả năng bị thương nặng hoặc tử vong. Nói cách khác, dây an toàn làm giảm lợi ích của việc lái xe chậm và cẩn thận. Mọi người phản ứng với dây an toàn giống như phản ứng trước một sự cải thiện điều kiện đường sá — bằng cách lái nhanh hơn và ít cẩn trọng hơn. Hệ quả của luật dây an toàn, do đó, là số lượng các vụ tai nạn tăng lên. Sự suy giảm trong hành vi lái xe an toàn gây ra tác động bất lợi rõ rệt đối với người đi bộ, những người dễ gặp tai nạn hơn nhưng (không giống như tài xế) lại không được hưởng lợi ích bảo vệ tăng thêm từ dây an toàn. Thoạt đầu, lập luận này nghe có vẻ suy đoán suông. Thế nhưng trong một nghiên cứu kinh điển năm 1975, nhà kinh tế học Sam Peltzman đã chứng minh rằng các đạo luật an toàn xe hơi thực sự tạo ra nhiều hệ quả như thế: ít ca tử vong hơn trên mỗi vụ tai nạn nhưng số vụ tai nạn lại nhiều hơn, dẫn đến số tài xế tử vong ít thay đổi trong khi số người đi bộ thiệt mạng lại tăng lên. Khi phân tích bất kỳ chính sách nào, chúng ta không chỉ phải xem xét các tác động trực tiếp mà cả những tác động gián tiếp ít hiển nhiên hơn vận hành thông qua các động cơ khuyến khích.',
        enText:
          "Consider how a seat belt law alters a driver's cost–benefit calculation. Seat belts make accidents less costly because they reduce the likelihood of injury or death. In other words, seat belts reduce the benefits of slow and careful driving. People respond to seat belts as they would to an improvement in road conditions—by driving faster and less carefully. The result of a seat belt law, therefore, is a larger number of accidents. The decline in safe driving has a clear, adverse impact on pedestrians, who are more likely to find themselves in an accident but (unlike the drivers) don't have the benefit of added protection. At first, this discussion of incentives and seat belts might seem like idle speculation. Yet in a classic 1975 study, economist Sam Peltzman argued that auto-safety laws have had many of these effects. According to Peltzman's evidence, these laws produce both fewer deaths per accident and more accidents. He concluded that the net result is little change in the number of driver deaths and an increase in the number of pedestrian deaths. When analyzing any policy, we must consider not only the direct effects but also the less obvious indirect effects that work through incentives.",
      },
    ],
  },
  {
    digitalPage: 7,
    originalPageRange: 'Nguyên bản tr. 8–9',
    runningHeaderLeft: 'CHƯƠNG 1 · MƯỜI NGUYÊN LÝ KINH TẾ HỌC',
    runningHeaderRight: 'PHẦN I · NHẬP MÔN',
    sectionId: 'principle-4',
    blocks: [
      {
        blockId: 'c1-cs-gas',
        sectionId: 'principle-4',
        type: 'case_study',
        originalPageRef: 'tr. 8–9',
        titleVi: 'Nghiên cứu tình huống: Tác động khuyến khích của giá xăng',
        titleEn: 'Case Study: The Incentive Effects of Gasoline Prices',
        viText:
          'Từ năm 2005 đến năm 2008, giá dầu trên thị trường dầu mỏ thế giới tăng vọt, kết quả của nguồn cung hạn chế cùng với nhu cầu bùng nổ từ tăng trưởng toàn cầu mạnh mẽ, đặc biệt tại Trung Quốc. Giá xăng tại Hoa Kỳ tăng từ khoảng 2 đô-la lên khoảng 4 đô-la mỗi gallon. Vào thời điểm đó, báo chí tràn ngập những câu chuyện về cách con người phản ứng trước động cơ tiết kiệm nhiên liệu gia tăng, đôi khi theo những cách hiển nhiên, đôi khi theo những cách ít ngờ tới hơn. Dưới đây là một số câu chuyện tiêu biểu:',
        enText:
          'From 2005 to 2008 the price of oil in world oil markets skyrocketed, the result of limited supplies together with surging demand from robust world growth, especially in China. The price of gasoline in the United States rose from about $2 to about $4 a gallon. At the time, the news was filled with stories about how people responded to the increased incentive to conserve, sometimes in obvious ways, sometimes in less obvious ways. Here is a sampling of various stories:',
        itemsVi: [
          '"Khi giá xăng tăng vọt, người mua đổ xô sang xe hơi cỡ nhỏ."',
          '"Khi giá xăng leo thang, doanh số xe tay ga cũng tăng theo."',
          '"Giá xăng đẩy doanh số và dịch vụ sửa chữa xe đạp vào số cao hơn."',
          '"Giá xăng khiến lượng hành khách đi phương tiện công cộng tăng vọt."',
          '"Nhu cầu lạc đà tăng khi giá dầu leo thang": Nông dân tại bang Rajasthan của Ấn Độ đang tìm lại chú lạc đà khiêm nhường. Khi chi phí vận hành máy kéo ngốn xăng tăng cao, loài động vật móng guốc chẵn này đang trở lại.',
          '"Các hãng hàng không lao đao, nhưng sổ đặt hàng của Boeing và Airbus lại chật kín": Nhu cầu đối với máy bay mới tiết kiệm nhiên liệu hơn chưa bao giờ lớn đến thế. Các phiên bản mới nhất của Airbus A320 và Boeing 737 tiết kiệm chi phí vận hành tới 40% so với các máy bay đời cũ mà một số hãng Mỹ vẫn dùng.',
          '"Thói quen mua nhà điều chỉnh theo giá xăng cao": Trong hành trình tìm nhà mới, Demetrius Stroud tính toán và nhận ra rằng khi giá xăng leo thang, chuyển đến sống gần ga tàu Amtrak là lựa chọn tốt nhất cho ví tiền của mình.',
          '"Giá xăng đẩy sinh viên sang các khóa học trực tuyến": Với Christy LaBadie, sinh viên năm hai tại Cao đẳng Cộng đồng Northampton, quãng đường lái xe 30 phút từ nhà tới khu học xá Bethlehem, bang Pennsylvania đã trở thành gánh nặng tài chính khi giá xăng vượt quá 4 đô-la một gallon. Vì vậy học kỳ này cô quyết định đăng ký học trực tuyến để tiết kiệm chuyến đi và tiền bạc.',
          '"Diddy ngừng bay chuyên cơ riêng vì giá nhiên liệu": Giá nhiên liệu đã khiến một hành khách bay thường xuyên không ngờ tới phải hạ cánh là Sean "Diddy" Combs. Ông trùm nhạc hip-hop cho biết hiện nay ông bay bằng các hãng hàng không thương mại thay vì chuyên cơ riêng — vốn trước đây tiêu tốn từ 200.000 đô-la trở lên cho một chuyến khứ hồi giữa New York và Los Angeles. "Tôi thực sự đang đi máy bay thương mại đây," Diddy nói trước khi bước lên khoang hạng nhất và giơ thẻ lên tàu trước ống kính. "Giá xăng cao đến mức như vậy đấy."',
        ],
        itemsEn: [
          '"As Gas Prices Soar, Buyers Are Flocking to Small Cars"',
          '"As Gas Prices Climb, So Do Scooter Sales"',
          '"Gas Prices Knock Bicycles Sales, Repairs into Higher Gear"',
          '"Gas Prices Send Surge of Riders to Mass Transit"',
          '"Camel Demand Up as Oil Price Soars": Farmers in the Indian state of Rajasthan are rediscovering the humble camel.',
          '"The Airlines Are Suffering, But the Order Books of Boeing and Airbus Are Bulging"',
          '"Home Buying Practices Adjust to High Gas Prices": Demetrius Stroud crunched the numbers and moved near an Amtrak station.',
          '"Gas Prices Drive Students to Online Courses": Christy LaBadie decided to take an online course to save herself the trip—and the money.',
          '"Diddy Halts Private Jet Flights Over Fuel Prices": Sean "Diddy" Combs switched from $200,000 private jet roundtrips to commercial flights.',
        ],
      },
      {
        blockId: 'c1-cs-gas-end',
        sectionId: 'principle-4',
        type: 'paragraph',
        originalPageRef: 'tr. 9',
        viText:
          'Nhiều diễn biến trong số này hóa ra chỉ mang tính tạm thời. Cuộc suy thoái kinh tế bắt đầu năm 2008 và kéo dài sang năm 2009 đã làm giảm nhu cầu dầu mỏ thế giới, khiến giá xăng giảm xuống đáng kể. Vẫn chưa có tin tức gì về việc liệu ông Combs đã quay trở lại chuyên cơ riêng của mình hay chưa.',
        enText:
          'Many of these developments proved transitory. The economic downturn that began in 2008 and continued into 2009 reduced the world demand for oil, and the price of gasoline declined substantially. No word yet on whether Mr. Combs has returned to his private jet.',
      },
      {
        blockId: 'c1-qq-1',
        sectionId: 'principle-4',
        type: 'quick_quiz',
        originalPageRef: 'tr. 9',
        titleVi: 'Kiểm tra nhanh (Quick Quiz)',
        titleEn: 'Quick Quiz',
        viText:
          'Hãy mô tả một sự đánh đổi quan trọng mà bạn vừa đối mặt gần đây. • Nêu một ví dụ về một hành động có cả chi phí cơ hội bằng tiền và phi tiền tệ. • Mô tả một động cơ khuyến khích mà cha mẹ bạn đã đưa ra nhằm tác động đến hành vi của bạn.',
        enText:
          'Describe an important trade-off you recently faced. • Give an example of some action that has both a monetary and nonmonetary opportunity cost. • Describe an incentive your parents offered to you in an effort to influence your behavior.',
      },
    ],
  },
  {
    digitalPage: 8,
    originalPageRange: 'Nguyên bản tr. 9',
    runningHeaderLeft: 'PHẦN I · NHẬP MÔN',
    runningHeaderRight: 'CHƯƠNG 1 · MƯỜI NGUYÊN LÝ KINH TẾ HỌC',
    sectionId: 'principle-4',
    blocks: [
      {
        blockId: 'c1-news-buses',
        sectionId: 'principle-4',
        type: 'in_the_news',
        originalPageRef: 'tr. 9',
        titleVi: 'Trong tin tức: Trả lương theo động cơ khuyến khích',
        titleEn: 'In The News: Incentive Pay',
        subtitleVi: 'Nơi những chuyến xe buýt chạy đúng giờ (Where the Buses Run on Time)',
        subtitleEn:
          "As this article illustrates, how people are paid affects their incentives and the decisions they make. (The article's author, by the way, subsequently became one of the chief economic advisers to President Barack Obama.)",
        authorLine: 'Austan Goolsbee · Ghi chú: Như bài viết minh họa, cách thức trả lương ảnh hưởng tới động cơ và quyết định của con người. (Tác giả bài báo sau đó trở thành một trong những cố vấn kinh tế trưởng của Tổng thống Barack Obama.)',
        sourceLine: 'Nguồn: Slate.com, ngày 16 tháng 3 năm 2006.',
        viText:
          'Vào một buổi chiều mùa hè, chặng đường lái xe về nhà từ Đại học Chicago lên phía bắc thành phố hẳn là một trong những cung đường đi làm đẹp nhất thế giới. Bên trái trên đại lộ Lake Shore Drive, bạn đi qua Công viên Grant, một số tòa nhà chọc trời đầu tiên của thế giới và tháp Sears. Bên phải là sắc xanh thẫm của Hồ Michigan. Nhưng dù cảnh đẹp đến mấy, giao thông có thể là một cơn ác mộng. Vì thế, nếu bạn lái xe trên tuyến đường này mỗi ngày, bạn sẽ học được các lối tắt. Bạn biết rằng nếu đường ùn ứ từ đài phun nước Buckingham kéo dài đến tận McCormick Place, tốt hơn hết là rẽ vào các tuyến phố nội đô rồi nhập lại vào Lake Shore Drive ở đoạn vài dặm về phía bắc.\n\nTuy nhiên, rất nhiều xe buýt lại đứng chôn chân trong các dòng kẹt xe đó. Tôi luôn tự hỏi về điều này: Tại sao các tài xế xe buýt không đi đường tắt? Chắc chắn họ biết những lối tắt ấy — họ lái đúng tuyến đường đó mỗi ngày, và hẳn họ tránh kẹt xe khi lái chiếc xe hơi riêng của mình. Xe buýt không đón trả khách dọc đại lộ Lake Shore Drive, vì vậy họ sẽ không bỏ rơi hành khách nào nếu đi vòng tránh đoạn ùn tắc. Và khi xe buýt bị trễ trong giao thông dày đặc, điều đó tàn phá lịch trình vận hành đã định sẵn. Thay vì cứ mỗi 10 phút có một chuyến, ba chiếc xe buýt lại dồn cục đến cùng lúc sau nửa giờ. Kiểu dồn chuyến đó là cách kém hiệu quả nhất để vận hành một hệ thống giao thông công cộng. Vậy tại sao không đi vào các con phố nội đô nếu điều đó giúp lịch trình được giãn cách hợp lý và đúng giờ?\n\nThoạt đầu bạn có thể nghĩ rằng vấn đề là các tài xế không được trả lương đủ cao để tính toán chiến lược. Nhưng tài xế xe buýt Chicago nằm trong nhóm được trả lương cao thứ bảy toàn quốc; nhân viên toàn thời gian kiếm hơn 23 đô-la mỗi giờ theo khảo sát tháng 11 năm 2004. Vấn đề có thể không nằm ở việc họ được trả bao nhiêu, mà nằm ở cách thức họ được trả lương. Ít nhất đó là hàm ý từ một nghiên cứu mới về tài xế xe buýt tại Chile do Ryan Johnson và David Reiley thuộc Đại học Arizona cùng Juan Carlos Muñoz thuộc Đại học Công giáo Giáo hoàng Chile thực hiện.\n\nCác công ty ở Chile trả lương cho tài xế xe buýt theo một trong hai cách: hoặc theo giờ, hoặc theo số lượng hành khách. Việc trả lương theo hành khách dẫn đến thời gian chậm trễ ngắn hơn đáng kể. Hãy trao cho họ động cơ khuyến khích, và các tài xế bắt đầu hành xử giống như những người bình thường. Họ đi đường tắt khi giao thông tệ. Họ rút ngắn giờ nghỉ ăn và nghỉ giải lao. Họ muốn nhanh chóng lên đường và đón được nhiều hành khách nhất có thể. Nói ngắn gọn, năng suất của họ tăng lên.\n\nTất nhiên, không phải mọi khía cạnh của trả lương theo động cơ khuyến khích đều hoàn hảo. Khi tài xế xe buýt bắt đầu di chuyển nhanh hơn từ nơi này sang nơi khác, họ gặp nhiều tai nạn hơn (giống như phần còn lại của chúng ta). Một số hành khách cũng phàn nàn rằng chuyến đi khiến họ buồn nôn vì tài xế đạp ga ngay khi hành khách cuối cùng vừa bước lên xe. Tuy vậy, khi được lựa chọn, hành khách áp đảo lựa chọn những công ty xe buýt đưa họ tới nơi đúng giờ. Hơn 95 phần trăm các tuyến xe tại Santiago áp dụng hình thức trả lương theo động cơ khuyến khích.\n\nCó lẽ lẽ ra chúng ta nên biết trước rằng trả lương theo động cơ khuyến khích có thể nâng cao năng suất của tài xế xe buýt. Suy cho cùng, xe taxi ở Chicago vẫn đi các lối tắt trên Lake Shore Drive để tránh đoạn kẹt xe mà xe buýt chỉ ngồi yên chịu trận. Vì tài xế taxi kiếm tiền dựa trên mỗi chuyến đi họ thực hiện, họ muốn đưa bạn về nhà nhanh nhất có thể để có thể đón thêm vị khách tiếp theo.',
        enText:
          'Where the Buses Run on Time by Austan Goolsbee (Slate.com, March 16, 2006). How people are paid—by the hour versus by the passenger—fundamentally alters driver incentives, shortcuts, productivity, and on-time transit performance.',
      },
    ],
  },
  {
    digitalPage: 9,
    originalPageRange: 'Nguyên bản tr. 10–11',
    runningHeaderLeft: 'CHƯƠNG 1 · MƯỜI NGUYÊN LÝ KINH TẾ HỌC',
    runningHeaderRight: 'PHẦN I · NHẬP MÔN',
    sectionId: 'how-people-interact',
    blocks: [
      {
        blockId: 'c1-sec2-hdr',
        sectionId: 'how-people-interact',
        type: 'section_header',
        originalPageRef: 'tr. 10',
        titleVi: 'Con người tương tác với nhau như thế nào',
        titleEn: 'How People Interact',
        viText: 'Con người tương tác với nhau như thế nào',
        enText: 'How People Interact',
      },
      {
        blockId: 'c1-sec2-intro',
        sectionId: 'how-people-interact',
        type: 'paragraph',
        originalPageRef: 'tr. 10',
        viText:
          'Bốn nguyên lý đầu tiên đã bàn về cách các cá nhân ra quyết định. Trong đời sống hằng ngày, nhiều quyết định của chúng ta không chỉ ảnh hưởng đến bản thân mình mà còn tác động đến những người khác. Ba nguyên lý tiếp theo đề cập đến cách con người tương tác với nhau.',
        enText:
          'The first four principles discussed how individuals make decisions. As we go about our lives, many of our decisions affect not only ourselves but other people as well. The next three principles concern how people interact with one another.',
      },
      {
        blockId: 'c1-pr5-hdr',
        sectionId: 'principle-5',
        type: 'subsection_header',
        originalPageRef: 'tr. 10',
        titleVi: 'Nguyên lý 5: Thương mại có thể làm cho mọi người đều được lợi',
        titleEn: 'Principle 5: Trade Can Make Everyone Better Off',
        viText: 'Nguyên lý 5: Thương mại có thể làm cho mọi người đều được lợi',
        enText: 'Principle 5: Trade Can Make Everyone Better Off',
      },
      {
        blockId: 'c1-pr5-p1',
        sectionId: 'principle-5',
        type: 'paragraph',
        originalPageRef: 'tr. 10',
        viText:
          'Có thể bạn từng nghe trên bản tin rằng người Nhật là đối thủ cạnh tranh của chúng ta trong nền kinh tế thế giới. Ở một số khía cạnh, điều này đúng vì các doanh nghiệp Mỹ và Nhật Bản sản xuất nhiều loại hàng hóa giống nhau. Ford và Toyota cạnh tranh để giành cùng nhóm khách hàng trên thị trường ô tô. Apple và Sony cạnh tranh để giành cùng nhóm khách hàng trên thị trường máy nghe nhạc kỹ thuật số.',
        enText:
          'You may have heard on the news that the Japanese are our competitors in the world economy. In some ways, this is true because American and Japanese firms produce many of the same goods. Ford and Toyota compete for the same customers in the market for automobiles. Apple and Sony compete for the same customers in the market for digital music players.',
      },
      {
        blockId: 'c1-pr5-p2',
        sectionId: 'principle-5',
        type: 'paragraph',
        originalPageRef: 'tr. 10',
        viText:
          'Tuy nhiên, người ta rất dễ bị ngộ nhận khi nghĩ về sự cạnh tranh giữa các quốc gia. Thương mại giữa Hoa Kỳ và Nhật Bản không giống như một trận đấu thể thao mà trong đó một bên thắng và bên kia thua. Thực tế hoàn toàn ngược lại: Thương mại giữa hai quốc gia có thể làm cho cả hai quốc gia đều trở nên khá giả hơn.',
        enText:
          'Yet it is easy to be misled when thinking about competition among countries. Trade between the United States and Japan is not like a sports contest in which one side wins and the other side loses. In fact, the opposite is true: Trade between two countries can make each country better off.',
      },
      {
        blockId: 'c1-pr5-p3',
        sectionId: 'principle-5',
        type: 'paragraph',
        originalPageRef: 'tr. 10',
        viText:
          'Để thấy rõ tại sao, hãy xét xem thương mại ảnh hưởng đến gia đình bạn như thế nào. Khi một thành viên trong gia đình bạn đi tìm việc làm, người đó cạnh tranh với thành viên của các gia đình khác cũng đang tìm việc. Các gia đình cũng cạnh tranh với nhau khi đi mua sắm vì gia đình nào cũng muốn mua hàng hóa tốt nhất với giá thấp nhất. Theo một nghĩa nào đó, mỗi gia đình trong nền kinh tế đang cạnh tranh với tất cả các gia đình khác. Bất chấp sự cạnh tranh đó, gia đình bạn sẽ không khá hơn nếu tự cô lập mình khỏi mọi gia đình khác. Nếu làm vậy, gia đình bạn sẽ phải tự trồng lương thực, tự may quần áo và tự xây nhà ở. Rõ ràng, gia đình bạn thu được rất nhiều lợi ích từ khả năng trao đổi, mua bán với người khác. Thương mại cho phép mỗi người chuyên môn hóa vào những hoạt động mà mình làm tốt nhất, dù đó là làm nông, may vá hay xây dựng nhà cửa. Bằng cách giao thương với người khác, mọi người có thể mua được chủng loại hàng hóa và dịch vụ đa dạng hơn với chi phí thấp hơn.',
        enText:
          'To see why, consider how trade affects your family. When a member of your family looks for a job, he or she competes against members of other families who are looking for jobs. Families also compete against one another when they go shopping because each family wants to buy the best goods at the lowest prices. In a sense, each family in the economy is competing with all other families. Despite this competition, your family would not be better off isolating itself from all other families. If it did, your family would need to grow its own food, make its own clothes, and build its own home. Clearly, your family gains much from its ability to trade with others. Trade allows each person to specialize in the activities he or she does best, whether it is farming, sewing, or home building. By trading with others, people can buy a greater variety of goods and services at lower cost.',
      },
      {
        blockId: 'c1-pr5-p4',
        sectionId: 'principle-5',
        type: 'paragraph',
        originalPageRef: 'tr. 10',
        viText:
          'Các quốc gia cũng như các gia đình đều được hưởng lợi từ khả năng giao thương với nhau. Thương mại cho phép các quốc gia chuyên môn hóa vào lĩnh vực họ làm tốt nhất và tận hưởng chủng loại hàng hóa, dịch vụ phong phú hơn. Người Nhật Bản, cũng như người Pháp, người Ai Cập và người Brazil, vừa là đối tác của chúng ta trong nền kinh tế thế giới bao nhiêu thì cũng là đối thủ cạnh tranh của chúng ta bấy nhiêu.',
        enText:
          'Countries as well as families benefit from the ability to trade with one another. Trade allows countries to specialize in what they do best and to enjoy a greater variety of goods and services. The Japanese, as well as the French and the Egyptians and the Brazilians, are as much our partners in the world economy as they are our competitors.',
      },
      {
        blockId: 'c1-cartoon-trade',
        sectionId: 'principle-5',
        type: 'cartoon_note',
        originalPageRef: 'tr. 10',
        titleVi: 'Tranh biếm họa (The Wall Street Journal)',
        viText: '"Với 5 đô-la một tuần, bố có thể ngồi xem bóng chày mà không bị cằn nhằn chuyện cắt cỏ nữa!"',
        enText: '"For $5 a week you can watch baseball without being nagged to cut the grass!"',
      },
      {
        blockId: 'c1-pr6-hdr',
        sectionId: 'principle-6',
        type: 'subsection_header',
        originalPageRef: 'tr. 10',
        titleVi: 'Nguyên lý 6: Thị trường thường là một phương thức tốt để tổ chức hoạt động kinh tế',
        titleEn: 'Principle 6: Markets Are Usually a Good Way to Organize Economic Activity',
        viText: 'Nguyên lý 6: Thị trường thường là một phương thức tốt để tổ chức hoạt động kinh tế',
        enText: 'Principle 6: Markets Are Usually a Good Way to Organize Economic Activity',
      },
      {
        blockId: 'c1-pr6-p1',
        sectionId: 'principle-6',
        type: 'paragraph',
        originalPageRef: 'tr. 10',
        viText:
          'Sự sụp đổ của chủ nghĩa cộng sản tại Liên Xô và Đông Âu vào thập niên 1980 có lẽ là biến đổi quan trọng nhất trên thế giới trong nửa thế kỷ qua. Các quốc gia cộng sản vận hành dựa trên tiền đề rằng các quan chức chính phủ là người ở vị thế tốt nhất để phân bổ các nguồn lực khan hiếm của nền kinh tế. Những nhà lập kế hoạch tập trung này quyết định hàng hóa và dịch vụ nào được sản xuất, sản xuất bao nhiêu và ai là người sản xuất cũng như tiêu dùng chúng. Lý thuyết đằng sau cơ chế kế hoạch hóa tập trung cho rằng chỉ chính phủ mới có thể tổ chức hoạt động kinh tế theo cách thúc đẩy phúc lợi kinh tế cho toàn bộ đất nước.',
        enText:
          "The collapse of communism in the Soviet Union and Eastern Europe in the 1980s may be the most important change in the world during the past half century. Communist countries worked on the premise that government officials were in the best position to allocate the economy's scarce resources. These central planners decided what goods and services were produced, how much was produced, and who produced and consumed these goods and services. The theory behind central planning was that only the government could organize economic activity in a way that promoted economic well-being for the country as a whole.",
      },
      {
        blockId: 'c1-def-market-econ',
        sectionId: 'principle-6',
        type: 'definition',
        originalPageRef: 'tr. 10',
        termId: 'market-economy',
        titleVi: 'Kinh tế thị trường (Market economy)',
        titleEn: 'market economy',
        viText:
          'Một nền kinh tế phân bổ nguồn lực thông qua các quyết định phi tập trung của nhiều doanh nghiệp và hộ gia đình khi họ tương tác trên thị trường hàng hóa và dịch vụ.',
        enText:
          'an economy that allocates resources through the decentralized decisions of many firms and households as they interact in markets for goods and services',
      },
    ],
  },
  {
    digitalPage: 10,
    originalPageRange: 'Nguyên bản tr. 10–11',
    runningHeaderLeft: 'PHẦN I · NHẬP MÔN',
    runningHeaderRight: 'CHƯƠNG 1 · MƯỜI NGUYÊN LÝ KINH TẾ HỌC',
    sectionId: 'principle-7',
    blocks: [
      {
        blockId: 'c1-pr6-p2',
        sectionId: 'principle-6',
        type: 'paragraph',
        originalPageRef: 'tr. 10–11',
        viText:
          'Hầu hết các quốc gia từng theo mô hình kinh tế kế hoạch hóa tập trung đã từ bỏ hệ thống đó và thay vào đó đang phát triển nền kinh tế thị trường (market economy). Trong nền kinh tế thị trường, quyết định của nhà lập kế hoạch trung ương được thay thế bằng quyết định của hàng triệu doanh nghiệp và hộ gia đình. Các doanh nghiệp quyết định tuyển dụng ai và sản xuất cái gì. Các hộ gia đình quyết định làm việc cho doanh nghiệp nào và dùng thu nhập của mình để mua thứ gì. Những doanh nghiệp và hộ gia đình này tương tác với nhau trên thương trường, nơi giá cả và lợi ích cá nhân (self-interest) dẫn dắt các quyết định của họ.',
        enText:
          'Most countries that once had centrally planned economies have abandoned the system and are instead developing market economies. In a market economy, the decisions of a central planner are replaced by the decisions of millions of firms and households. Firms decide whom to hire and what to make. Households decide which firms to work for and what to buy with their incomes. These firms and households interact in the marketplace, where prices and self-interest guide their decisions.',
      },
      {
        blockId: 'c1-pr6-p3',
        sectionId: 'principle-6',
        type: 'paragraph',
        originalPageRef: 'tr. 11',
        viText:
          'Thoạt nhìn, thành công của các nền kinh tế thị trường có vẻ khó lý giải. Trong nền kinh tế thị trường, chẳng có ai đứng ra chăm lo cho phúc lợi kinh tế của toàn xã hội cả. Thị trường tự do bao gồm vô số người mua và người bán đủ loại hàng hóa và dịch vụ, và tất cả họ chủ yếu chỉ quan tâm đến lợi ích của chính mình. Thế nhưng bất chấp việc ra quyết định phi tập trung và những chủ thể ra quyết định vì tư lợi, các nền kinh tế thị trường đã chứng minh được khả năng thành công vượt bậc trong việc tổ chức hoạt động kinh tế nhằm thúc đẩy phúc lợi kinh tế chung.',
        enText:
          'At first glance, the success of market economies is puzzling. In a market economy, no one is looking out for the economic well-being of society as a whole. Free markets contain many buyers and sellers of numerous goods and services, and all of them are interested primarily in their own well-being. Yet despite decentralized decision making and self-interested decision makers, market economies have proven remarkably successful in organizing economic activity to promote overall economic well-being.',
      },
      {
        blockId: 'c1-pr6-p4',
        sectionId: 'principle-6',
        type: 'paragraph',
        originalPageRef: 'tr. 11',
        viText:
          'Trong cuốn sách năm 1776 mang tựa đề Nghiên cứu về bản chất và nguyên nhân sự giàu có của các quốc gia (An Inquiry into the Nature and Causes of the Wealth of Nations), nhà kinh tế học Adam Smith đã đưa ra nhận xét nổi tiếng nhất trong toàn bộ lịch sử kinh tế học: Các hộ gia đình và doanh nghiệp tương tác trên thị trường hành xử như thể được dẫn dắt bởi một "bàn tay vô hình" (invisible hand) đưa họ tới những kết quả thị trường đáng mong muốn. Một trong những mục tiêu của chúng ta trong cuốn sách này là tìm hiểu xem bàn tay vô hình này vận hành phép màu của nó như thế nào.',
        enText:
          'In his 1776 book An Inquiry into the Nature and Causes of the Wealth of Nations, economist Adam Smith made the most famous observation in all of economics: Households and firms interacting in markets act as if they are guided by an "invisible hand" that leads them to desirable market outcomes. One of our goals in this book is to understand how this invisible hand works its magic.',
      },
      {
        blockId: 'c1-pr6-p5',
        sectionId: 'principle-6',
        type: 'paragraph',
        originalPageRef: 'tr. 11',
        viText:
          'Khi học kinh tế học, bạn sẽ biết rằng giá cả chính là công cụ mà bàn tay vô hình sử dụng để điều phối hoạt động kinh tế. Trên bất kỳ thị trường nào, người mua nhìn vào mức giá khi xác định lượng cầu, còn người bán nhìn vào mức giá khi quyết định lượng cung. Kết quả từ những quyết định của người mua và người bán là giá cả thị trường phản ánh đồng thời cả giá trị của hàng hóa đối với xã hội lẫn chi phí để xã hội tạo ra hàng hóa đó. Tuệ giác vĩ đại của Smith là giá cả tự điều chỉnh để dẫn dắt từng người mua và người bán đi tới những kết quả mà trong nhiều trường hợp sẽ tối đa hóa phúc lợi của toàn xã hội.',
        enText:
          "As you study economics, you will learn that prices are the instrument with which the invisible hand directs economic activity. In any market, buyers look at the price when determining how much to demand, and sellers look at the price when deciding how much to supply. As a result of the decisions that buyers and sellers make, market prices reflect both the value of a good to society and the cost to society of making the good. Smith's great insight was that prices adjust to guide these individual buyers and sellers to reach outcomes that, in many cases, maximize the well-being of society as a whole.",
      },
      {
        blockId: 'c1-pr6-p6',
        sectionId: 'principle-6',
        type: 'paragraph',
        originalPageRef: 'tr. 11',
        viText:
          'Tuệ giác của Smith kéo theo một hệ quả quan trọng: Khi chính phủ ngăn cản giá cả tự điều chỉnh một cách tự nhiên theo cung và cầu, chính phủ đã cản trở năng lực điều phối của bàn tay vô hình đối với quyết định của các hộ gia đình và doanh nghiệp cấu thành nên nền kinh tế. Hệ quả này giải thích tại sao thuế tác động bất lợi đến việc phân bổ nguồn lực, bởi thuế làm méo mó giá cả và qua đó làm sai lệch quyết định của hộ gia đình và doanh nghiệp. Nó cũng giải thích tác hại to lớn do các chính sách kiểm soát giá trực tiếp gây ra, chẳng hạn như kiểm soát tiền thuê nhà. Và nó lý giải sự thất bại của chủ nghĩa cộng sản: tại các nước cộng sản, giá cả không được xác lập trên thị trường mà bị các nhà lập kế hoạch trung ương ấn định. Họ thiếu thông tin thiết yếu về thị hiếu người tiêu dùng và chi phí của nhà sản xuất — những thông tin vốn được phản ánh qua giá cả trong nền kinh tế thị trường. Các nhà lập kế hoạch tập trung thất bại vì họ đã cố gắng vận hành nền kinh tế với một cánh tay bị trói sau lưng — đó là bàn tay vô hình của thị trường.',
        enText:
          "Smith's insight has an important corollary: When the government prevents prices from adjusting naturally to supply and demand, it impedes the invisible hand's ability to coordinate the decisions of the households and firms that make up the economy. This corollary explains why taxes adversely affect the allocation of resources, for they distort prices and thus the decisions of households and firms. It also explains the great harm caused by policies that directly control prices, such as rent control. And it explains the failure of communism. In communist countries, prices were not determined in the marketplace but were dictated by central planners. These planners lacked the necessary information about consumers' tastes and producers' costs, which in a market economy is reflected in prices. Central planners failed because they tried to run the economy with one hand tied behind their backs—the invisible hand of the marketplace.",
      },
      {
        blockId: 'c1-pr7-hdr',
        sectionId: 'principle-7',
        type: 'subsection_header',
        originalPageRef: 'tr. 11',
        titleVi: 'Nguyên lý 7: Đôi khi chính phủ có thể cải thiện được kết quả của thị trường',
        titleEn: 'Principle 7: Governments Can Sometimes Improve Market Outcomes',
        viText: 'Nguyên lý 7: Đôi khi chính phủ có thể cải thiện được kết quả của thị trường',
        enText: 'Principle 7: Governments Can Sometimes Improve Market Outcomes',
      },
      {
        blockId: 'c1-def-property',
        sectionId: 'principle-7',
        type: 'definition',
        originalPageRef: 'tr. 11',
        termId: 'property-rights',
        titleVi: 'Quyền sở hữu (Property rights)',
        titleEn: 'property rights',
        viText: 'Khả năng của một cá nhân trong việc sở hữu và thực thi quyền kiểm soát đối với các nguồn lực khan hiếm.',
        enText: 'the ability of an individual to own and exercise control over scarce resources',
      },
      {
        blockId: 'c1-pr7-p1',
        sectionId: 'principle-7',
        type: 'paragraph',
        originalPageRef: 'tr. 11',
        viText:
          'Nếu bàn tay vô hình của thị trường kỳ diệu đến thế, tại sao chúng ta vẫn cần đến chính phủ? Một mục đích của việc học kinh tế học là giúp bạn mài giũa quan điểm về vai trò và phạm vi phù hợp của chính sách chính phủ. Lý do thứ nhất khiến chúng ta cần chính phủ là bàn tay vô hình chỉ có thể phát huy phép màu của nó nếu chính phủ thực thi các quy tắc và duy trì các thể chế vốn là chìa khóa cho một nền kinh tế thị trường. Quan trọng nhất, các nền kinh tế thị trường cần các thể chế để bảo vệ quyền sở hữu (property rights) sao cho các cá nhân có thể sở hữu và kiểm soát các nguồn lực khan hiếm. Một người nông dân sẽ không trồng lương thực nếu anh ta dự liệu mùa màng của mình bị đánh cắp; một nhà hàng sẽ không phục vụ bữa ăn trừ phi được bảo đảm rằng khách hàng sẽ thanh toán trước khi rời đi; và một công ty giải trí sẽ không sản xuất đĩa DVD nếu quá nhiều khách hàng tiềm năng trốn trả tiền bằng cách sao chép lậu. Tất cả chúng ta đều dựa vào lực lượng cảnh sát và tòa án do chính phủ cung cấp để thực thi quyền của mình đối với những thứ chúng ta tạo ra — và bàn tay vô hình trông cậy vào khả năng bảo vệ quyền của chúng ta.',
        enText:
          "If the invisible hand of the market is so great, why do we need government? One purpose of studying economics is to refine your view about the proper role and scope of government policy. One reason we need government is that the invisible hand can work its magic only if the government enforces the rules and maintains the institutions that are key to a market economy. Most important, market economies need institutions to enforce property rights so individuals can own and control scarce resources. A farmer won't grow food if he expects his crop to be stolen; a restaurant won't serve meals unless it is assured that customers will pay before they leave; and an entertainment company won't produce DVDs if too many potential customers avoid paying by making illegal copies. We all rely on government-provided police and courts to enforce our rights over the things we produce—and the invisible hand counts on our ability to enforce our rights.",
      },
    ],
  },
];
