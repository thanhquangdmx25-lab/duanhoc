/* ==========================================================================
   CAU-HOI-300.JS
   Ngân hàng 300 câu hỏi Giáo dục phòng, chống HIV/AIDS
   và tác hại của ma túy học đường dành cho học sinh THCS (chuẩn lớp 8).
   - duck  : Quầy Đua Vịt   (100 câu: HIV/AIDS, hệ miễn dịch, phòng tránh, pháp luật, chống kỳ thị)
   - shoot : Quầy Bắn Bóng  (100 câu: nhận diện ma túy thế hệ mới, cơ chế tác động lên hệ thần kinh)
   - horse : Quầy Đua Ngựa  (100 câu: kỹ năng từ chối tình huống thực tế, pháp luật lứa tuổi lớp 8)
   Mỗi câu có difficulty: easy / medium / hard (Dễ / Trung bình / Khó).
   Các dạng câu hỏi (type):
   - mcq   : trắc nghiệm 4 lựa chọn (phan tích kiến thức).
   - short : tự luận tình huống thực tế, chấm tự động theo từ khóa (đạt >= 50%).
   - tf    : Đúng/Sai nhiều ý (đúng toàn bộ mới tính điểm).
   - match : nối cột / ghép cặp.
   - fill  : điền từ khóa vào chỗ trống từ danh sách gợi ý.
   Phần dưới là manager.js (quản lý lượt chơi + chấm điểm + giao diện trả lời).
   ========================================================================== */
window.CAU_HOI_300 = (function () {
  'use strict';

  // ===== Quầy Đua Vịt: duck =====
  var duck = [
    // ----- DỄ: 34 câu -----
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Vì sao HIV lại làm suy giảm hệ miễn dịch của cơ thể?", "options": ["Vì HIV tấn công và phá hủy các tế bào miễn dịch CD4", "Vì HIV ăn hết thức ăn trong dạ dày", "Vì HIV làm xương giòn và dễ gãy", "Vì HIV chỉ gây ngứa ngoài da"], "answer": 0, "explanation": "HIV tấn công tế bào CD4 (tế bào T hỗ trợ) - chỉ huy của hệ miễn dịch - khiến cơ thể mất dần khả năng chống lại nhiều bệnh.", "id": "duck-e-01"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "HIV là tên viết tắt của cụm từ tiếng Anh nào?", "options": ["Hepatitis Infectious Virus (vi-rút viêm gan truyền nhiễm)", "Human Influenza Virus (vi-rút cúm ở người)", "Human Immunodeficiency Virus (vi-rút gây suy giảm miễn dịch ở người)", "High Immunity Virus (vi-rút miễn dịch cao)"], "answer": 2, "explanation": "HIV là viết tắt của Human Immunodeficiency Virus, nghĩa là vi-rút gây suy giảm miễn dịch ở người.", "id": "duck-e-02"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "AIDS là gì?", "options": ["Một loại vắc-xin phòng HIV", "Là giai đoạn cuối của nhiễm HIV, khi hệ miễn dịch đã suy yếu nặng", "Một loại thuốc chữa khỏi HIV", "Tên một loại xét nghiệm máu"], "answer": 1, "explanation": "AIDS là hội chứng suy giảm miễn dịch mắc phải, giai đoạn cuối của nhiễm HIV khi hệ miễn dịch suy yếu nặng.", "id": "duck-e-03"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "HIV lây truyền qua mấy con đường chính?", "options": ["Hai con đường", "Ba con đường", "Bốn con đường", "Năm con đường"], "answer": 1, "explanation": "HIV lây qua ba con đường chính: đường máu, đường tình dục và từ mẹ sang con.", "id": "duck-e-04"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Hành vi nào sau đây KHÔNG làm lây truyền HIV?", "options": ["Dùng chung bơm kim tiêm", "Quan hệ tình dục không an toàn", "Ôm, bắt tay, dùng chung bát đũa", "Từ mẹ sang con trong thai kỳ"], "answer": 2, "explanation": "Ôm, bắt tay hay dùng chung bát đũa là tiếp xúc thông thường nên không làm lây truyền HIV.", "id": "duck-e-05"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Muỗi đốt có thể làm lây truyền HIV không?", "options": ["Có, vì muỗi hút máu người bệnh", "Không, vì HIV không sống và nhân lên trong cơ thể muỗi", "Có, nhưng chỉ vào mùa hè", "Có, nếu muỗi đốt nhiều người liên tiếp"], "answer": 1, "explanation": "HIV không sống và nhân lên trong cơ thể muỗi nên muỗi đốt không làm lây truyền HIV.", "id": "duck-e-06"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Xét nghiệm HIV nhằm mục đích gì?", "options": ["Kiểm tra nhóm máu của một người", "Đo chiều cao và cân nặng", "Kiểm tra xem một người có bị nhiễm HIV hay không", "Kiểm tra thị lực của học sinh"], "answer": 2, "explanation": "Xét nghiệm HIV giúp xác định một người có nhiễm HIV hay không.", "id": "duck-e-07"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "ARV là gì?", "options": ["Là vắc-xin phòng bệnh lao", "Là thuốc giảm đau thông thường", "Là loại vitamin bổ sung", "Là loại thuốc kháng vi-rút giúp ức chế HIV, làm chậm quá trình suy giảm miễn dịch"], "answer": 3, "explanation": "ARV là thuốc kháng vi-rút, giúp ức chế HIV và làm chậm quá trình suy giảm miễn dịch.", "id": "duck-e-08"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Tế bào CD4 thuộc loại tế bào nào của cơ thể?", "options": ["Tế bào hồng cầu", "Tế bào miễn dịch (tế bào T hỗ trợ)", "Tế bào thần kinh", "Tế bào xương"], "answer": 1, "explanation": "CD4 là tế bào miễn dịch, còn gọi là tế bào T hỗ trợ, giữ vai trò điều phối hệ miễn dịch.", "id": "duck-e-09"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Dùng chung bơm kim tiêm có thể làm lây HIV vì lý do gì?", "options": ["Vì kim tiêm quá to gây đau", "Vì kim tiêm bị gỉ sét", "Vì bơm tiêm đựng nhiều nước", "Vì kim tiêm có thể còn dính máu của người nhiễm HIV"], "answer": 3, "explanation": "Kim tiêm dùng chung có thể còn dính máu của người nhiễm HIV, đưa vi-rút trực tiếp vào máu người khác.", "id": "duck-e-10"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "HIV có thể lây từ mẹ sang con qua những thời điểm nào?", "options": ["Chỉ khi con đi học", "Trong thai kỳ, khi sinh và khi cho con bú", "Chỉ khi con lớn lên", "Chỉ khi mẹ hắt hơi"], "answer": 1, "explanation": "HIV có thể lây từ mẹ sang con trong thai kỳ, khi sinh và khi cho con bú.", "id": "duck-e-11"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Hiện nay đã có vắc-xin phòng HIV cho con người chưa?", "options": ["Đã có vắc-xin phổ biến", "Sắp có vắc-xin trong tháng sau", "Chưa có vắc-xin phòng HIV", "Chỉ có vắc-xin cho trẻ em"], "answer": 2, "explanation": "Đến nay vẫn chưa có vắc-xin phòng HIV, vì vậy phòng bệnh dựa vào các biện pháp dự phòng.", "id": "duck-e-12"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Nhiễm HIV hiện nay có thể chữa khỏi hoàn toàn không?", "options": ["Chữa khỏi hoàn toàn bằng ARV", "Không cần điều trị gì", "Chưa chữa khỏi hoàn toàn, nhưng ARV giúp kiểm soát và sống khỏe mạnh", "Chữa khỏi bằng cách uống nước cam"], "answer": 2, "explanation": "Chưa có cách chữa khỏi hoàn toàn HIV, nhưng điều trị ARV giúp kiểm soát vi-rút và sống khỏe mạnh.", "id": "duck-e-13"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Sử dụng bao cao su đúng cách khi quan hệ tình dục giúp gì?", "options": ["Tăng khả năng học tập", "Chữa khỏi HIV ngay lập tức", "Giúp cao thêm", "Giảm nguy cơ lây nhiễm HIV và các bệnh lây qua đường tình dục"], "answer": 3, "explanation": "Bao cao su dùng đúng cách giúp giảm nguy cơ lây nhiễm HIV và các bệnh lây qua đường tình dục.", "id": "duck-e-14"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Theo quy định pháp luật, người nhiễm HIV có được đi học không?", "options": ["Được đi học như mọi người, không bị phân biệt đối xử", "Không được đi học", "Chỉ được học ở nhà", "Chỉ được học lớp đặc biệt"], "answer": 0, "explanation": "Người nhiễm HIV có quyền đi học như mọi người và không bị phân biệt đối xử.", "id": "duck-e-15"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Kỳ thị người nhiễm HIV là gì?", "options": ["Là thái độ phân biệt, xa lánh, coi thường người nhiễm HIV", "Là cùng học với bạn", "Là giúp đỡ bạn học tập", "Là tặng quà cho bạn"], "answer": 0, "explanation": "Kỳ thị là thái độ phân biệt, xa lánh, coi thường người nhiễm HIV và là hành vi bị pháp luật nghiêm cấm.", "id": "duck-e-16"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "HIV nhân lên chủ yếu trong loại tế bào nào?", "options": ["Tế bào hồng cầu", "Tế bào gan", "Tế bào da", "Tế bào miễn dịch CD4"], "answer": 3, "explanation": "HIV xâm nhập và nhân lên chủ yếu trong tế bào miễn dịch CD4.", "id": "duck-e-17"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Nước bọt, nước mắt, mồ hôi có lây truyền HIV không?", "options": ["Không lây, vì nồng độ vi-rút ở đây rất thấp và không đủ để lây nhiễm", "Lây rất mạnh", "Lây khi vui vẻ", "Lây nếu tiếp xúc nhiều"], "answer": 0, "explanation": "Các dịch như nước bọt, nước mắt, mồ hôi có nồng độ HIV rất thấp nên không đủ để lây truyền.", "id": "duck-e-18"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Khi nào một người nên đi xét nghiệm HIV?", "options": ["Chỉ khi bị ốm nặng", "Chỉ khi được bố mẹ đưa đi", "Khi có nguy cơ phơi nhiễm hoặc muốn biết tình trạng sức khỏe của mình", "Chỉ khi đã có triệu chứng AIDS"], "answer": 2, "explanation": "Nên xét nghiệm khi có nguy cơ phơi nhiễm hoặc muốn biết tình trạng của mình, vì biết sớm giúp điều trị kịp thời.", "id": "duck-e-19"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Tải lượng vi-rút (viral load) là gì?", "options": ["Là số lượng vi-rút HIV có trong máu của người nhiễm", "Là số lượng hồng cầu trong máu", "Là cân nặng của người bệnh", "Là số lần uống thuốc mỗi ngày"], "answer": 0, "explanation": "Tải lượng vi-rút là số lượng vi-rút HIV đo được trong máu người nhiễm.", "id": "duck-e-20"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Vì sao quan hệ tình dục không an toàn có thể làm lây HIV?", "options": ["Vì tiếp xúc gần gũi bạn bè", "Vì ăn uống chung", "Vì dùng chung quần áo", "Vì dịch cơ thể chứa vi-rút tiếp xúc với niêm mạc và vết xước trong quá trình quan hệ"], "answer": 3, "explanation": "Dịch cơ thể chứa HIV có thể tiếp xúc với niêm mạc và các vết xước nhỏ trong quá trình quan hệ tình dục.", "id": "duck-e-21"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Khi bị kim tiêm bẩn đâm vào tay, việc đầu tiên nên làm là gì?", "options": ["Đợi vài ngày xem có sao không", "Rửa ngay vết thương bằng xà phòng dưới vòi nước và báo người lớn", "Bịt kín vết thương lại và quên đi", "Nặn máu thật mạnh cho chảy hết"], "answer": 1, "explanation": "Cần rửa ngay vết thương bằng xà phòng dưới vòi nước, không nặn bừa, rồi báo người lớn và đến cơ sở y tế.", "id": "duck-e-22"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Theo luật, kết quả xét nghiệm HIV của một người phải được xử lý như thế nào?", "options": ["Công khai cho cả lớp biết", "Đăng lên mạng xã hội", "Bảo mật, chỉ thông báo cho người được xét nghiệm và người có trách nhiệm", "Thông báo cho tất cả hàng xóm"], "answer": 2, "explanation": "Kết quả xét nghiệm HIV phải được bảo mật, chỉ thông báo cho người được xét nghiệm và người có trách nhiệm.", "id": "duck-e-23"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "HIV có lây khi bơi chung hồ bơi với người nhiễm HIV không?", "options": ["Có, vì nước hồ lây bệnh", "Có, nếu bơi gần nhau", "Có, nếu uống nước hồ", "Không, vì HIV không lây qua nước bể bơi và tiếp xúc thông thường"], "answer": 3, "explanation": "HIV không lây qua nước bể bơi hay các tiếp xúc thông thường.", "id": "duck-e-24"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Giai đoạn cửa sổ trong nhiễm HIV là gì?", "options": ["Giai đoạn vi-rút ngủ yên không hoạt động", "Khoảng thời gian sau khi nhiễm nhưng xét nghiệm chưa phát hiện được kháng thể HIV", "Giai đoạn đã chữa khỏi bệnh", "Giai đoạn cuối của bệnh AIDS"], "answer": 1, "explanation": "Giai đoạn cửa sổ là thời gian đã nhiễm HIV nhưng cơ thể chưa sản sinh đủ kháng thể để xét nghiệm phát hiện.", "id": "duck-e-25"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Điều trị ARV đúng và đều đặn mang lại lợi ích gì?", "options": ["Giúp ức chế vi-rút, bảo vệ hệ miễn dịch và kéo dài cuộc sống khỏe mạnh", "Chữa khỏi HIV hoàn toàn trong một ngày", "Thay thế được xét nghiệm", "Không cần dùng bao cao su nữa trong mọi trường hợp"], "answer": 0, "explanation": "ARV đều đặn giúp ức chế vi-rút, bảo vệ hệ miễn dịch và kéo dài cuộc sống khỏe mạnh cho người nhiễm HIV.", "id": "duck-e-26"},
    {"stall": "duck", "difficulty": "easy", "type": "short", "question": "Trong giờ sinh hoạt lớp, một bạn bị ngã chảy máu cam rất nhiều. Nếu em ở gần đó, em sẽ làm gì để vừa giúp bạn vừa an toàn cho mình?", "answer": "Em lấy khăn giấy hoặc gạc sạch cho bạn cầm để máu ngừng chảy và tránh để máu dính trực tiếp vào tay mình. Em giữ khoảng cách an toàn với máu, nếu có dính máu thì rửa ngay bằng xà phòng, rồi báo thầy cô hoặc nhân viên y tế của trường để hỗ trợ bạn. Em không kỳ thị mà giúp bạn bình tĩnh, đồng thời không tiếp xúc trực tiếp với máu của người khác.", "sampleAnswer": "Em lấy khăn giấy hoặc gạc sạch cho bạn cầm để máu ngừng chảy và tránh để máu dính trực tiếp vào tay mình. Em giữ khoảng cách an toàn với máu, nếu có dính máu thì rửa ngay bằng xà phòng, rồi báo thầy cô hoặc nhân viên y tế của trường để hỗ trợ bạn. Em không kỳ thị mà giúp bạn bình tĩnh, đồng thời không tiếp xúc trực tiếp với máu của người khác.", "keywords": ["gạc sạch", "rửa ngay bằng xà phòng", "báo thầy cô", "không kỳ thị"], "explanation": "Khi tiếp xúc với máu, cần tránh để máu dính trực tiếp vào cơ thể, rửa bằng xà phòng nếu có dính và báo người lớn để được hỗ trợ an toàn.", "id": "duck-e-27"},
    {"stall": "duck", "difficulty": "easy", "type": "short", "question": "Một bạn trong lớp hỏi em: Người nhiễm HIV có được đi học chung với mình không? Em trả lời bạn thế nào?", "answer": "Em giải thích rằng người nhiễm HIV hoàn toàn có quyền đi học như mọi người và không lây qua tiếp xúc thông thường như ngồi chung bàn, học nhóm hay vui chơi. Pháp luật nước ta nghiêm cấm phân biệt đối xử với người nhiễm HIV, nên chúng ta nên học tập và chơi với bạn bình thường. Em cũng nhắc bạn rằng kỳ thị chỉ làm người nhiễm HIV thêm khó khăn và khiến bệnh khó được phòng chống.", "sampleAnswer": "Em giải thích rằng người nhiễm HIV hoàn toàn có quyền đi học như mọi người và không lây qua tiếp xúc thông thường như ngồi chung bàn, học nhóm hay vui chơi. Pháp luật nước ta nghiêm cấm phân biệt đối xử với người nhiễm HIV, nên chúng ta nên học tập và chơi với bạn bình thường. Em cũng nhắc bạn rằng kỳ thị chỉ làm người nhiễm HIV thêm khó khăn và khiến bệnh khó được phòng chống.", "keywords": ["có quyền đi học", "không lây", "nghiêm cấm phân biệt đối xử", "kỳ thị"], "explanation": "Người nhiễm HIV có quyền học tập như mọi người; pháp luật nghiêm cấm phân biệt đối xử nên không có lý do để xa lánh bạn.", "id": "duck-e-28"},
    {"stall": "duck", "difficulty": "easy", "type": "short", "question": "Em nghe tin đồn một bạn cùng trường nhiễm HIV và nhiều bạn bắt đầu xa lánh bạn ấy. Nếu em chứng kiến, em sẽ làm gì?", "answer": "Em không lan truyền tin đồn và giải thích cho các bạn rằng HIV không lây qua việc học chung, chơi chung nên không có lý do gì để xa lánh. Em động viên bạn, ngồi học và chơi cùng bạn như bình thường để bạn không cảm thấy bị kỳ thị. Nếu tin đồn gây ảnh hưởng xấu, em báo thầy cô để cùng nhắc nhở cả lớp tôn trọng quyền và sự riêng tư của bạn.", "sampleAnswer": "Em không lan truyền tin đồn và giải thích cho các bạn rằng HIV không lây qua việc học chung, chơi chung nên không có lý do gì để xa lánh. Em động viên bạn, ngồi học và chơi cùng bạn như bình thường để bạn không cảm thấy bị kỳ thị. Nếu tin đồn gây ảnh hưởng xấu, em báo thầy cô để cùng nhắc nhở cả lớp tôn trọng quyền và sự riêng tư của bạn.", "keywords": ["không lan truyền tin đồn", "không lây", "xa lánh", "báo thầy cô"], "explanation": "HIV không lây qua tiếp xúc thông thường; lan truyền tin đồn và xa lánh là biểu hiện của kỳ thị, cần dừng lại và tôn trọng quyền riêng tư.", "id": "duck-e-29"},
    {"stall": "duck", "difficulty": "easy", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "HIV lây truyền qua ba con đường chính: đường máu, đường tình dục và từ mẹ sang con.", "answer": true}, {"text": "Dùng chung bát đũa với người nhiễm HIV sẽ bị lây bệnh.", "answer": false}, {"text": "Ôm, bắt tay người nhiễm HIV không làm lây truyền HIV.", "answer": true}], "explanation": "HIV chỉ lây qua ba đường chính; tiếp xúc thông thường như ăn uống chung, ôm, bắt tay không làm lây nhiễm.", "id": "duck-e-30"},
    {"stall": "duck", "difficulty": "easy", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "Hiện nay chưa có vắc-xin phòng HIV cho người.", "answer": true}, {"text": "Thuốc ARV có thể chữa khỏi hoàn toàn HIV ngay lập tức.", "answer": false}, {"text": "Điều trị ARV đều đặn giúp người nhiễm HIV sống khỏe mạnh và kéo dài tuổi thọ.", "answer": true}], "explanation": "Chưa có vắc-xin và chưa chữa khỏi hoàn toàn HIV, nhưng ARV đều đặn giúp kiểm soát bệnh và sống khỏe mạnh.", "id": "duck-e-31"},
    {"stall": "duck", "difficulty": "easy", "type": "match", "question": "Ghép mỗi khái niệm về HIV với nội dung đúng.", "pairs": [{"left": "HIV", "right": "Vi-rút gây suy giảm miễn dịch ở người"}, {"left": "AIDS", "right": "Giai đoạn cuối của nhiễm HIV khi hệ miễn dịch suy yếu nặng"}, {"left": "ARV", "right": "Thuốc kháng vi-rút dùng để ức chế HIV"}], "explanation": "HIV là vi-rút gây bệnh; AIDS là giai đoạn cuối; ARV là thuốc kháng vi-rút giúp kiểm soát HIV.", "id": "duck-e-32"},
    {"stall": "duck", "difficulty": "easy", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "HIV lây truyền qua ba con đường chính: đường máu, đường ___ và đường từ ___ sang con.", "blanks": ["tình dục", "mẹ"], "bank": ["tình dục", "mẹ", "hô hấp", "tiêu hóa"], "explanation": "Ba đường lây chính của HIV là đường máu, đường tình dục và từ mẹ sang con.", "id": "duck-e-33"},
    {"stall": "duck", "difficulty": "easy", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Vi-rút HIV tấn công và phá hủy các tế bào ___, làm cơ thể dần mất khả năng ___ bệnh tật.", "blanks": ["CD4", "chống lại"], "bank": ["CD4", "chống lại", "hồng cầu", "tiêu hóa"], "explanation": "HIV phá hủy tế bào CD4 khiến cơ thể mất dần khả năng chống lại bệnh tật.", "id": "duck-e-34"},
    // ----- TRUNG BÌNH: 33 câu -----
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Vì sao khi HIV phá hủy nhiều tế bào CD4, cơ thể lại dễ mắc nhiều bệnh nhiễm trùng cơ hội?", "options": ["Vì CD4 là tế bào chỉ huy điều phối hệ miễn dịch, mất nhiều CD4 thì hệ miễn dịch không còn khả năng chống lại mầm bệnh", "Vì CD4 là tế bào giúp tiêu hóa thức ăn", "Vì mất CD4 làm xương yếu đi", "Vì CD4 là tế bào vận chuyển ô-xy"], "answer": 0, "explanation": "CD4 điều phối hệ miễn dịch; khi bị phá hủy nhiều, cơ thể mất khả năng chống lại các mầm bệnh, dẫn tới nhiễm trùng cơ hội.", "id": "duck-m-01"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Tại sao trong giai đoạn cửa sổ, kết quả xét nghiệm HIV có thể âm tính dù người đó đã nhiễm vi-rút?", "options": ["Vì vi-rút đã bị tiêu diệt hoàn toàn", "Vì xét nghiệm luôn cho kết quả sai", "Vì cơ thể chưa sản sinh đủ kháng thể để xét nghiệm phát hiện", "Vì người đó chưa từng nhiễm HIV"], "answer": 2, "explanation": "Trong giai đoạn cửa sổ, cơ thể chưa sản sinh đủ kháng thể kháng HIV nên xét nghiệm kháng thể có thể cho kết quả âm tính giả.", "id": "duck-m-02"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "PEP (dự phòng sau phơi nhiễm) cần được bắt đầu trong khoảng thời gian nào để đạt hiệu quả cao nhất?", "options": ["Sau một tháng kể từ khi phơi nhiễm", "Sau một năm", "Chỉ khi đã xuất hiện triệu chứng", "Trong vòng 72 giờ, càng sớm càng tốt"], "answer": 3, "explanation": "PEP hiệu quả nhất khi bắt đầu trong vòng 72 giờ sau phơi nhiễm, càng sớm càng tốt.", "id": "duck-m-03"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "PrEP là biện pháp dự phòng HIV như thế nào?", "options": ["Tiêm vắc-xin sau khi đã nhiễm bệnh", "Uống thuốc kháng vi-rút trước khi có nguy cơ phơi nhiễm để phòng lây nhiễm", "Chữa khỏi HIV chỉ sau một liều duy nhất", "Rửa tay bằng xà phòng để diệt vi-rút trong máu"], "answer": 1, "explanation": "PrEP là dùng thuốc kháng vi-rút trước khi có nguy cơ phơi nhiễm nhằm phòng lây nhiễm HIV.", "id": "duck-m-04"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Vì sao quan hệ tình dục không an toàn lại có nguy cơ lây HIV cao?", "options": ["Vì da bị bẩn khi tiếp xúc", "Vì ăn uống chung trong bữa tiệc", "Vì niêm mạc dễ bị tổn thương nhỏ và dịch cơ thể chứa vi-rút tiếp xúc trực tiếp", "Vì không đeo khẩu trang khi gần nhau"], "answer": 2, "explanation": "Niêm mạc dễ có tổn thương nhỏ, và dịch cơ thể chứa HIV có thể tiếp xúc trực tiếp gây lây nhiễm.", "id": "duck-m-05"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Vì sao HIV có thể lây từ mẹ sang con trong thai kỳ?", "options": ["Vì mẹ hắt hơi vào người con", "Vì vi-rút có thể đi qua nhau thai và xâm nhập vào thai nhi", "Vì con chơi chung đồ chơi với mẹ", "Vì mẹ dạy con học"], "answer": 1, "explanation": "Trong thai kỳ, HIV có thể đi qua nhau thai và xâm nhập vào thai nhi.", "id": "duck-m-06"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Vì sao kết quả xét nghiệm HIV phải được giữ bí mật?", "options": ["Vì kết quả xét nghiệm không chính xác", "Vì không ai quan tâm đến thông tin này", "Để bán thông tin cho người khác", "Để bảo vệ quyền riêng tư và tránh kỳ thị, phân biệt đối xử với người được xét nghiệm"], "answer": 3, "explanation": "Bảo mật kết quả giúp bảo vệ quyền riêng tư của người xét nghiệm và tránh kỳ thị, phân biệt đối xử.", "id": "duck-m-07"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Tải lượng vi-rút ở mức không phát hiện được có ý nghĩa gì với mục tiêu điều trị HIV?", "options": ["Vi-rút bị ức chế mạnh đến mức giảm mạnh nguy cơ lây truyền và giữ hệ miễn dịch khỏe", "Vi-rút đã bị tiêu diệt khỏi cơ thể hoàn toàn", "Không cần uống thuốc nữa", "Bệnh sẽ tự khỏi"], "answer": 0, "explanation": "Khi điều trị tốt, tải lượng vi-rút xuống dưới ngưỡng phát hiện, giúp giảm mạnh nguy cơ lây truyền và bảo vệ miễn dịch.", "id": "duck-m-08"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Vì sao người tiêm chích ma túy dùng chung bơm kim tiêm lại có nguy cơ lây HIV rất cao?", "options": ["Vì bơm kim tiêm quá to gây đau", "Vì ma túy chứa vi-rút HIV", "Vì máu của người nhiễm còn dính trong bơm kim tiêm được đưa trực tiếp vào máu người khác", "Vì không rửa tay trước khi tiêm"], "answer": 2, "explanation": "Máu của người nhiễm HIV còn dính trong bơm kim tiêm được đưa trực tiếp vào máu người khác, làm nguy cơ lây nhiễm rất cao.", "id": "duck-m-09"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Hành vi nào sau đây là nguy cơ lây nhiễm HIV qua đường máu?", "options": ["Cắt tóc bằng kéo riêng", "Xăm hình, xỏ khuyên bằng dụng cụ chưa được tiệt trùng", "Ăn chung mâm cơm với người nhiễm HIV", "Đi bơi ở bể công cộng"], "answer": 1, "explanation": "Xăm hình, xỏ khuyên bằng dụng cụ chưa tiệt trùng có thể đưa máu nhiễm vi-rút vào cơ thể, là nguy cơ lây qua đường máu.", "id": "duck-m-10"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Điều trị ARV cho phụ nữ mang thai nhiễm HIV có ý nghĩa gì với thai nhi?", "options": ["Giúp thai nhi cao lớn hơn", "Giúp thai nhi thông minh hơn", "Không có tác dụng gì", "Giúp giảm mạnh nguy cơ lây truyền HIV từ mẹ sang con"], "answer": 3, "explanation": "Điều trị ARV cho mẹ giúp giảm mạnh nguy cơ lây truyền HIV từ mẹ sang con.", "id": "duck-m-11"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Vì sao người nhiễm HIV được khuyến khích điều trị ARV ngay khi phát hiện bệnh?", "options": ["Để khỏi bệnh ngay lập tức", "Để khỏi phải xét nghiệm lại", "Để ức chế vi-rút sớm, bảo vệ hệ miễn dịch và giảm nguy cơ lây cho người khác", "Để không cần ăn uống lành mạnh"], "answer": 2, "explanation": "Điều trị sớm giúp ức chế vi-rút, bảo vệ hệ miễn dịch và giảm nguy cơ lây truyền cho người khác.", "id": "duck-m-12"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Thông tin nào đúng về khả năng lây truyền HIV khi tải lượng vi-rút dưới ngưỡng phát hiện?", "options": ["Không còn bất kỳ nguy cơ nào và không cần biện pháp gì", "Nguy cơ lây truyền qua đường tình dục rất thấp, nhưng vẫn cần các biện pháp an toàn khác", "Vẫn lây rất mạnh như chưa điều trị", "Nguy cơ chỉ tăng vào mùa đông"], "answer": 1, "explanation": "Dưới ngưỡng phát hiện giúp nguy cơ lây qua đường tình dục rất thấp, nhưng vẫn nên duy trì các biện pháp an toàn khác.", "id": "duck-m-13"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Vì sao không thể khẳng định một người nhiễm HIV chỉ dựa vào vẻ ngoài khỏe mạnh?", "options": ["Vì vẻ ngoài luôn nói đúng bệnh", "Vì người khỏe mạnh không thể nhiễm HIV", "Vì bệnh chỉ biểu hiện khi có vắc-xin", "Vì người nhiễm HIV có thể sống nhiều năm không triệu chứng, chỉ xét nghiệm mới biết chắc"], "answer": 3, "explanation": "Người nhiễm HIV có thể sống nhiều năm không triệu chứng, nên chỉ xét nghiệm mới xác định được.", "id": "duck-m-14"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Vì sao dùng chung dao cạo râu hoặc bàn chải đánh răng có nguy cơ lây HIV rất thấp nhưng vẫn nên tránh?", "options": ["Vì các vật này có thể dính máu, nhưng lượng máu và vi-rút thường rất ít", "Vì các vật này có chứa nhiều vi-rút HIV", "Vì dùng chung luôn làm lây bệnh chắc chắn", "Vì bàn chải đánh răng diệt được vi-rút"], "answer": 0, "explanation": "Các vật này có thể dính máu, nhưng lượng máu và vi-rút thường rất ít nên nguy cơ thấp; tuy vậy vẫn nên dùng riêng để an toàn.", "id": "duck-m-15"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Theo Luật Phòng, chống HIV/AIDS, hành vi nào bị nghiêm cấm?", "options": ["Đi học cùng bạn nhiễm HIV", "Chơi thể thao với bạn nhiễm HIV", "Phân biệt, kỳ thị và tiết lộ thông tin về người nhiễm HIV trái quy định", "Tặng quà cho bạn nhiễm HIV"], "answer": 2, "explanation": "Pháp luật nghiêm cấm phân biệt, kỳ thị và tiết lộ thông tin về người nhiễm HIV trái quy định.", "id": "duck-m-16"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Vì sao xét nghiệm HIV theo nguyên tắc tự nguyện và bảo mật lại quan trọng?", "options": ["Vì giúp người có nguy cơ yên tâm đi xét nghiệm, từ đó được điều trị sớm và phòng lây cho cộng đồng", "Vì để giấu bệnh cho người khác", "Vì để tránh phải uống thuốc", "Vì để bán kết quả cho bệnh viện"], "answer": 0, "explanation": "Tự nguyện và bảo mật giúp người có nguy cơ yên tâm xét nghiệm, nhờ đó được điều trị sớm và góp phần phòng lây cho cộng đồng.", "id": "duck-m-17"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Vì sao HIV tấn công đúng vào các tế bào miễn dịch mà không tấn công tế bào hồng cầu?", "options": ["Vì tế bào hồng cầu có màu đỏ", "Vì tế bào hồng cầu quá nhỏ", "Vì HIV không thể di chuyển trong máu", "Vì HIV nhận ra thụ thể đặc hiệu trên bề mặt tế bào CD4 để xâm nhập và nhân lên"], "answer": 3, "explanation": "HIV nhận ra thụ thể đặc hiệu trên bề mặt tế bào CD4 để xâm nhập và nhân lên, nên tấn công chọn lọc tế bào miễn dịch này.", "id": "duck-m-18"},
    {"stall": "duck", "difficulty": "medium", "type": "short", "question": "Giờ ra chơi, một bạn học lớp em bị ngã cầu thang và chảy máu khá nhiều ở đầu gối. Em sẽ sơ cứu và xử lý thế nào để an toàn?", "answer": "Em giữ bình tĩnh, bảo bạn ngồi nghỉ và dùng gạc hoặc băng sạch để cầm máu, không để máu dính trực tiếp vào tay mình. Nếu tay em có vết xước hoặc dính máu, em rửa ngay bằng xà phòng dưới vòi nước, rồi báo thầy cô hoặc nhân viên y tế để xử lý vết thương cho bạn. Em nhớ dùng găng tay hoặc túi ni-lông sạch để tránh tiếp xúc trực tiếp với máu.", "sampleAnswer": "Em giữ bình tĩnh, bảo bạn ngồi nghỉ và dùng gạc hoặc băng sạch để cầm máu, không để máu dính trực tiếp vào tay mình. Nếu tay em có vết xước hoặc dính máu, em rửa ngay bằng xà phòng dưới vòi nước, rồi báo thầy cô hoặc nhân viên y tế để xử lý vết thương cho bạn. Em nhớ dùng găng tay hoặc túi ni-lông sạch để tránh tiếp xúc trực tiếp với máu.", "keywords": ["gạc", "rửa ngay bằng xà phòng", "báo thầy cô", "tiếp xúc trực tiếp với máu"], "explanation": "Khi sơ cứu người chảy máu, cần tránh tiếp xúc trực tiếp với máu, dùng vật sạch cầm máu và rửa bằng xà phòng nếu có dính máu, rồi báo người lớn.", "id": "duck-m-19"},
    {"stall": "duck", "difficulty": "medium", "type": "short", "question": "Một người họ hàng của em thú nhận đã từng có hành vi nguy cơ và rất lo mình nhiễm HIV nhưng sợ đi xét nghiệm vì sợ lộ thông tin. Em sẽ khuyên thế nào?", "answer": "Em trấn an người họ hàng rằng xét nghiệm HIV là tự nguyện và kết quả được bảo mật, pháp luật bảo vệ thông tin của người xét nghiệm. Em khuyên họ nên đến cơ sở y tế để được tư vấn và xét nghiệm vì biết sớm tình trạng sẽ giúp điều trị kịp thời và sống khỏe mạnh. Em nhấn mạnh rằng kỳ thị không phải là vấn đề của họ mà là điều pháp luật nghiêm cấm, nên họ có thể yên tâm.", "sampleAnswer": "Em trấn an người họ hàng rằng xét nghiệm HIV là tự nguyện và kết quả được bảo mật, pháp luật bảo vệ thông tin của người xét nghiệm. Em khuyên họ nên đến cơ sở y tế để được tư vấn và xét nghiệm vì biết sớm tình trạng sẽ giúp điều trị kịp thời và sống khỏe mạnh. Em nhấn mạnh rằng kỳ thị không phải là vấn đề của họ mà là điều pháp luật nghiêm cấm, nên họ có thể yên tâm.", "keywords": ["tự nguyện", "bảo mật", "cơ sở y tế", "điều trị kịp thời"], "explanation": "Xét nghiệm HIV là tự nguyện và bảo mật; biết sớm giúp điều trị kịp thời, và pháp luật nghiêm cấm kỳ thị nên người xét nghiệm được bảo vệ.", "id": "duck-m-20"},
    {"stall": "duck", "difficulty": "medium", "type": "short", "question": "Trên đường đi học về, em thấy một người đàn ông lạ mặt đưa cho bạn em một gói hàng và hứa trả tiền nếu bạn mang đi giao giúp. Nếu là em, em sẽ xử lý thế nào?", "answer": "Em kéo bạn ra xa và khuyên bạn tuyệt đối không nhận gói hàng lạ vì rất có thể đó là ma túy hoặc chất cấm, nhận lời có thể bị lợi dụng để vận chuyển trái phép và vi phạm pháp luật. Em cùng bạn từ chối dứt khoát, rời khỏi chỗ đó ngay và báo cho thầy cô hoặc bố mẹ để được giúp đỡ. Em nhắc bạn không vì tiền hay lời dụ dỗ mà đánh đổi sự an toàn và tương lai của mình.", "sampleAnswer": "Em kéo bạn ra xa và khuyên bạn tuyệt đối không nhận gói hàng lạ vì rất có thể đó là ma túy hoặc chất cấm, nhận lời có thể bị lợi dụng để vận chuyển trái phép và vi phạm pháp luật. Em cùng bạn từ chối dứt khoát, rời khỏi chỗ đó ngay và báo cho thầy cô hoặc bố mẹ để được giúp đỡ. Em nhắc bạn không vì tiền hay lời dụ dỗ mà đánh đổi sự an toàn và tương lai của mình.", "keywords": ["không nhận gói hàng lạ", "ma túy", "báo cho thầy cô", "vi phạm pháp luật"], "explanation": "Nhận vận chuyển gói hàng lạ có thể bị lợi dụng vào ma túy và vi phạm pháp luật; cần từ chối, rời đi và báo người lớn.", "id": "duck-m-21"},
    {"stall": "duck", "difficulty": "medium", "type": "short", "question": "Một bạn cùng lớp rủ em thử thuốc lá điện tử có mùi trái cây vì cho rằng nó vô hại. Em sẽ phản ứng thế nào?", "answer": "Em từ chối khéo và giải thích rằng thuốc lá điện tử không hề vô hại mà còn có thể gây nghiện ni-cô-tin, dễ dẫn tới sử dụng các chất nguy hiểm hơn, trong đó có nguy cơ lây HIV khi tiêm chích ma túy chung kim tiêm. Em khuyên bạn không nên thử chỉ vì tò mò hay a dua, đồng thời rủ bạn tham gia hoạt động lành mạnh khác. Nếu bạn vẫn bị lôi kéo, em báo thầy cô để cùng giúp đỡ.", "sampleAnswer": "Em từ chối khéo và giải thích rằng thuốc lá điện tử không hề vô hại mà còn có thể gây nghiện ni-cô-tin, dễ dẫn tới sử dụng các chất nguy hiểm hơn, trong đó có nguy cơ lây HIV khi tiêm chích ma túy chung kim tiêm. Em khuyên bạn không nên thử chỉ vì tò mò hay a dua, đồng thời rủ bạn tham gia hoạt động lành mạnh khác. Nếu bạn vẫn bị lôi kéo, em báo thầy cô để cùng giúp đỡ.", "keywords": ["từ chối", "nghiện", "nguy cơ lây HIV", "báo thầy cô"], "explanation": "Thuốc lá điện tử có thể gây nghiện và là bước đệm dẫn tới các chất nguy hiểm, trong đó tiêm chích chung kim tiêm làm tăng nguy cơ lây HIV.", "id": "duck-m-22"},
    {"stall": "duck", "difficulty": "medium", "type": "short", "question": "Trong tiết sinh hoạt, cô giáo mời một người nhiễm HIV đến chia sẻ. Một số bạn tỏ ra sợ hãi và không muốn ngồi gần. Em sẽ làm gì?", "answer": "Em ngồi gần và lắng nghe như bình thường để làm gương, đồng thời giải thích với các bạn rằng HIV không lây qua ngồi gần, nói chuyện hay dùng chung bàn ghế. Em nhắc các bạn rằng kỳ thị và phân biệt đối xử là hành vi bị pháp luật nghiêm cấm và cũng không giúp phòng chống HIV. Em thể hiện thái độ tôn trọng, cảm thông để khách mời và mọi người đều cảm thấy thoải mái.", "sampleAnswer": "Em ngồi gần và lắng nghe như bình thường để làm gương, đồng thời giải thích với các bạn rằng HIV không lây qua ngồi gần, nói chuyện hay dùng chung bàn ghế. Em nhắc các bạn rằng kỳ thị và phân biệt đối xử là hành vi bị pháp luật nghiêm cấm và cũng không giúp phòng chống HIV. Em thể hiện thái độ tôn trọng, cảm thông để khách mời và mọi người đều cảm thấy thoải mái.", "keywords": ["không lây", "ngồi gần", "kỳ thị", "nghiêm cấm"], "explanation": "HIV không lây qua ngồi gần hay tiếp xúc thông thường; kỳ thị bị pháp luật nghiêm cấm nên cần ứng xử tôn trọng và cảm thông.", "id": "duck-m-23"},
    {"stall": "duck", "difficulty": "medium", "type": "short", "question": "Một người bạn thân tâm sự rằng vừa bị kim tiêm ở bãi rác đâm vào chân và bạn rất hoang mang. Em sẽ giúp bạn thế nào?", "answer": "Em giữ bình tĩnh trấn an bạn và cùng bạn rửa vết thương ngay bằng xà phòng dưới vòi nước, không nặn hoặc nạy vết thương. Em nhanh chóng đưa bạn đến báo bố mẹ bạn hoặc thầy cô để đưa bạn tới cơ sở y tế trong thời gian sớm nhất, vì dự phòng sau phơi nhiễm (PEP) hiệu quả nhất khi dùng trong vòng 72 giờ đầu. Em ở bên động viên bạn và nhắc bạn không nên giấu giếm vì lo sợ.", "sampleAnswer": "Em giữ bình tĩnh trấn an bạn và cùng bạn rửa vết thương ngay bằng xà phòng dưới vòi nước, không nặn hoặc nạy vết thương. Em nhanh chóng đưa bạn đến báo bố mẹ bạn hoặc thầy cô để đưa bạn tới cơ sở y tế trong thời gian sớm nhất, vì dự phòng sau phơi nhiễm (PEP) hiệu quả nhất khi dùng trong vòng 72 giờ đầu. Em ở bên động viên bạn và nhắc bạn không nên giấu giếm vì lo sợ.", "keywords": ["rửa vết thương", "xà phòng", "cơ sở y tế", "PEP"], "explanation": "Phơi nhiễm qua kim tiêm bẩn cần rửa vết thương bằng xà phòng, đến cơ sở y tế sớm để dự phòng PEP trong vòng 72 giờ.", "id": "duck-m-24"},
    {"stall": "duck", "difficulty": "medium", "type": "short", "question": "Người bạn cùng bàn của em bị ốm và sụt cân kéo dài, nhiều bạn đồn đoán bạn bị AIDS rồi xa lánh. Em nên ứng xử thế nào?", "answer": "Em không tham gia bàn tán hay lan truyền tin đồn vì sụt cân có thể do nhiều bệnh khác, không thể chỉ nhìn mà kết luận nhiễm HIV. Em chơi và giúp đỡ bạn như bình thường, động viên bạn đi khám bác sĩ để tìm đúng nguyên nhân bệnh. Em nhắc các bạn rằng đồn đoán và kỳ thị gây tổn thương tinh thần và vi phạm quyền riêng tư của bạn.", "sampleAnswer": "Em không tham gia bàn tán hay lan truyền tin đồn vì sụt cân có thể do nhiều bệnh khác, không thể chỉ nhìn mà kết luận nhiễm HIV. Em chơi và giúp đỡ bạn như bình thường, động viên bạn đi khám bác sĩ để tìm đúng nguyên nhân bệnh. Em nhắc các bạn rằng đồn đoán và kỳ thị gây tổn thương tinh thần và vi phạm quyền riêng tư của bạn.", "keywords": ["lan truyền tin đồn", "không thể chỉ nhìn mà kết luận", "đi khám bác sĩ", "kỳ thị"], "explanation": "Không thể dựa vào triệu chứng bên ngoài để kết luận nhiễm HIV; cần tôn trọng quyền riêng tư, không đồn đoán hay kỳ thị.", "id": "duck-m-25"},
    {"stall": "duck", "difficulty": "medium", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "HIV không lây qua ôm, bắt tay hay dùng chung bát đũa.", "answer": true}, {"text": "Muỗi đốt có thể làm lây truyền HIV.", "answer": false}, {"text": "Nếu điều trị ARV đều đặn để tải lượng vi-rút dưới ngưỡng phát hiện thì nguy cơ lây HIV qua đường tình dục rất thấp.", "answer": true}], "explanation": "HIV không lây qua giao tiếp thông thường và không lây qua muỗi đốt; điều trị ARV hiệu quả giúp giảm mạnh nguy cơ lây truyền.", "id": "duck-m-26"},
    {"stall": "duck", "difficulty": "medium", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "PEP cần được bắt đầu càng sớm càng tốt, tốt nhất trong vòng 72 giờ sau phơi nhiễm.", "answer": true}, {"text": "Kết quả xét nghiệm HIV có thể công khai cho cả lớp biết để mọi người cùng phòng tránh.", "answer": false}, {"text": "Người nhiễm HIV vẫn có quyền đi học và không bị phân biệt đối xử.", "answer": true}], "explanation": "PEP hiệu quả khi dùng sớm; thông tin xét nghiệm HIV phải bảo mật; người nhiễm HIV được pháp luật bảo vệ quyền học tập và chống phân biệt đối xử.", "id": "duck-m-27"},
    {"stall": "duck", "difficulty": "medium", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "Trong giai đoạn cửa sổ, người đã nhiễm HIV vẫn có thể truyền vi-rút cho người khác dù xét nghiệm chưa phát hiện.", "answer": true}, {"text": "Chỉ cần nhìn vẻ ngoài khỏe mạnh là biết chắc một người không nhiễm HIV.", "answer": false}, {"text": "Xét nghiệm HIV là tự nguyện và được bảo mật.", "answer": true}], "explanation": "Giai đoạn cửa sổ vẫn có khả năng lây vì vi-rút đã có trong cơ thể; không thể nhận biết bằng vẻ ngoài; xét nghiệm HIV theo nguyên tắc tự nguyện và bảo mật.", "id": "duck-m-28"},
    {"stall": "duck", "difficulty": "medium", "type": "match", "question": "Ghép mỗi tình huống với cách xử lý phù hợp để phòng lây nhiễm HIV.", "pairs": [{"left": "Bị kim tiêm bẩn đâm vào tay", "right": "Rửa vết thương bằng xà phòng và đến cơ sở y tế để dự phòng PEP sớm"}, {"left": "Phát hiện bạn dùng chung bơm kim tiêm", "right": "Khuyên bạn dừng lại, báo thầy cô và gia đình để được giúp đỡ"}, {"left": "Bạn cùng lớp nhiễm HIV", "right": "Học và chơi với bạn bình thường, không kỳ thị"}], "explanation": "Mỗi tình huống đều có cách ứng xử đúng: xử lý phơi nhiễm sớm, can thiệp hành vi nguy cơ và ứng xử không kỳ thị.", "id": "duck-m-29"},
    {"stall": "duck", "difficulty": "medium", "type": "match", "question": "Ghép mỗi khái niệm với nội dung đúng.", "pairs": [{"left": "Giai đoạn cửa sổ", "right": "Thời gian đã nhiễm nhưng xét nghiệm chưa phát hiện được kháng thể"}, {"left": "Tải lượng vi-rút", "right": "Số lượng vi-rút HIV có trong máu người nhiễm"}, {"left": "PEP", "right": "Dự phòng bằng thuốc sau khi có phơi nhiễm với HIV"}], "explanation": "Giai đoạn cửa sổ liên quan việc chưa phát hiện kháng thể; tải lượng vi-rút là lượng vi-rút trong máu; PEP là dự phòng sau phơi nhiễm.", "id": "duck-m-30"},
    {"stall": "duck", "difficulty": "medium", "type": "match", "question": "Ghép mỗi hành vi với mức nguy cơ lây nhiễm HIV tương ứng.", "pairs": [{"left": "Dùng chung bơm kim tiêm", "right": "Nguy cơ lây rất cao qua đường máu"}, {"left": "Ôm, bắt tay bạn học", "right": "Không có nguy cơ lây nhiễm"}, {"left": "Dùng chung dao cạo có dính máu", "right": "Nguy cơ lây rất thấp qua đường máu"}], "explanation": "Dùng chung bơm kim tiêm có nguy cơ rất cao; tiếp xúc thông thường hầu như không có nguy cơ; dùng chung dao cạo dính máu có nguy cơ rất thấp.", "id": "duck-m-31"},
    {"stall": "duck", "difficulty": "medium", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Để phòng lây nhiễm HIV qua đường máu, chúng ta không dùng chung bơm kim tiêm và các dụng cụ có thể dính ___; khi bị phơi nhiễm cần đến cơ sở y tế để được dự phòng ___ kịp thời.", "blanks": ["máu", "PEP"], "bank": ["máu", "PEP", "mồ hôi", "nước bọt"], "explanation": "Không dùng chung dụng cụ dính máu để phòng lây qua đường máu; dự phòng sau phơi nhiễm cần PEP kịp thời.", "id": "duck-m-32"},
    {"stall": "duck", "difficulty": "medium", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Điều trị ARV đều đặn giúp giảm ___ vi-rút xuống dưới ngưỡng phát hiện, nhờ đó bảo vệ hệ ___ và giảm nguy cơ lây cho người khác.", "blanks": ["tải lượng", "miễn dịch"], "bank": ["tải lượng", "miễn dịch", "huyết áp", "nhịp tim"], "explanation": "ARV làm giảm tải lượng vi-rút, bảo vệ hệ miễn dịch và giảm nguy cơ lây truyền.", "id": "duck-m-33"},
    // ----- KHÓ: 33 câu -----
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Vì sao HIV có khả năng ẩn mình trong các tế bào miễn dịch khiến cơ thể khó loại bỏ hoàn toàn vi-rút?", "options": ["Vì HIV lớn hơn tế bào nên không bị phát hiện", "Vì HIV sống chủ yếu trong dạ dày", "Vì HIV có thể chèn vật liệu di truyền của mình vào ADN của tế bào chủ và tồn tại dưới dạng tiền vi-rút ngủ yên", "Vì HIV chỉ tồn tại ngoài da"], "answer": 2, "explanation": "HIV chèn vật liệu di truyền vào ADN tế bào chủ và tồn tại dưới dạng tiền vi-rút ngủ yên, nên khó bị loại bỏ hoàn toàn.", "id": "duck-h-01"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Vì sao điều trị ARV phải được duy trì suốt đời mà không thể tự ý ngừng thuốc?", "options": ["Vì thuốc ARV gây nghiện như ma túy", "Vì ngừng thuốc sẽ khiến vi-rút bùng phát trở lại, làm suy giảm miễn dịch và có thể sinh ra vi-rút kháng thuốc", "Vì thuốc ARV chỉ bán theo đơn của bố mẹ", "Vì uống thuốc giúp cao thêm"], "answer": 1, "explanation": "Ngừng ARV đột ngột làm vi-rút bùng phát, suy giảm miễn dịch và dễ sinh ra chủng vi-rút kháng thuốc.", "id": "duck-h-02"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Vì sao việc tiếp cận điều trị ARV sớm cho mọi người nhiễm HIV lại có ý nghĩa với cả cộng đồng, không chỉ cá nhân?", "options": ["Vì người nhiễm HIV sẽ không cần đi làm nữa", "Vì ARV giúp chữa khỏi mọi bệnh truyền nhiễm khác", "Vì ARV có thể thay thế vắc-xin", "Vì điều trị hiệu quả làm giảm tải lượng vi-rút, từ đó giảm nguy cơ lây lan trong cộng đồng, góp phần khống chế dịch"], "answer": 3, "explanation": "Điều trị hiệu quả làm giảm tải lượng vi-rút, giảm lây lan và góp phần khống chế dịch ở cả cộng đồng.", "id": "duck-h-03"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Vì sao kỳ thị và phân biệt đối xử lại làm tình hình dịch HIV trở nên khó kiểm soát hơn?", "options": ["Vì kỳ thị làm vi-rút mạnh hơn", "Vì kỳ thị làm thuốc ARV mất tác dụng", "Vì khiến người có nguy cơ giấu bệnh, không dám xét nghiệm và điều trị, làm tăng lây nhiễm thầm lặng trong cộng đồng", "Vì kỳ thị làm xét nghiệm sai kết quả"], "answer": 2, "explanation": "Kỳ thị khiến người có nguy cơ giấu bệnh, không dám xét nghiệm và điều trị, làm lây nhiễm thầm lặng và khó kiểm soát dịch.", "id": "duck-h-04"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Một người xét nghiệm HIV âm tính ngay sau 5 ngày kể từ khi có hành vi nguy cơ. Vì sao kết quả này chưa thể khẳng định người đó không nhiễm HIV?", "options": ["Vì xét nghiệm HIV luôn cho kết quả ngẫu nhiên", "Vì có thể đang ở giai đoạn cửa sổ, khi kháng thể chưa đủ để xét nghiệm phát hiện, cần xét nghiệm lại sau một thời gian", "Vì người đó chắc chắn đã khỏi bệnh", "Vì chỉ cần xét nghiệm nước bọt là đủ"], "answer": 1, "explanation": "5 ngày sau phơi nhiễm có thể nằm trong giai đoạn cửa sổ, khi kháng thể chưa đủ để phát hiện, nên cần xét nghiệm lại sau thời gian phù hợp.", "id": "duck-h-05"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Theo quy định pháp luật Việt Nam, hành vi nào sau đây liên quan đến người nhiễm HIV là trái pháp luật?", "options": ["Cho con nhiễm HIV đi học bình thường", "Giữ bí mật tình trạng nhiễm HIV của con", "Đưa con đi khám và điều trị ARV", "Cha mẹ không cho con nhiễm HIV đi học, buộc con nghỉ học vì sợ lây cho bạn khác"], "answer": 3, "explanation": "Buộc học sinh nhiễm HIV nghỉ học là hành vi phân biệt đối xử trái pháp luật; quyền học tập của người nhiễm HIV được bảo vệ.", "id": "duck-h-06"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Vì sao khi tải lượng vi-rút dưới ngưỡng phát hiện, người nhiễm HIV vẫn cần tiếp tục dùng biện pháp an toàn khi quan hệ tình dục?", "options": ["Vì dưới ngưỡng phát hiện không đồng nghĩa với không còn vi-rút, vẫn cần bảo vệ để phòng các bệnh lây truyền khác và tránh lây nhiễm chéo", "Vì ARV làm tăng nguy cơ lây bệnh", "Vì tải lượng vi-rút luôn bằng không", "Vì bao cao su chữa được HIV"], "answer": 0, "explanation": "Dưới ngưỡng phát hiện không có nghĩa là hết vi-rút hoàn toàn; vẫn cần biện pháp an toàn để phòng bệnh lây truyền khác và tránh lây nhiễm chéo.", "id": "duck-h-07"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Vì sao xét nghiệm HIV ở trẻ sơ sinh của mẹ nhiễm HIV lại cần phương pháp đặc biệt, không dùng ngay xét nghiệm kháng thể như người lớn?", "options": ["Vì trẻ sơ sinh chưa có máu", "Vì trẻ sơ sinh không thể nhiễm HIV", "Vì kháng thể của mẹ có thể truyền sang con qua nhau thai, làm xét nghiệm kháng thể dễ cho kết quả dương tính giả trong thời gian đầu", "Vì kim tiêm không dùng được cho trẻ nhỏ"], "answer": 2, "explanation": "Kháng thể của mẹ truyền sang con qua nhau thai có thể gây dương tính giả ở trẻ sơ sinh, nên cần phương pháp xét nghiệm đặc biệt.", "id": "duck-h-08"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Vì sao việc bảo mật thông tin của người nhiễm HIV được xem là biện pháp vừa nhân văn vừa hiệu quả trong phòng, chống HIV/AIDS?", "options": ["Vì giúp che giấu tội phạm", "Vì tạo niềm tin để người có nguy cơ chủ động xét nghiệm, điều trị sớm, gián tiếp giảm lây nhiễm trong cộng đồng", "Vì giúp người bệnh khỏi nhanh hơn", "Vì giúp tiết kiệm thuốc ARV"], "answer": 1, "explanation": "Bảo mật tạo niềm tin để người có nguy cơ chủ động xét nghiệm và điều trị sớm, từ đó gián tiếp giảm lây nhiễm trong cộng đồng.", "id": "duck-h-09"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Vì sao phòng lây nhiễm HIV từ mẹ sang con lại hiệu quả nhất khi được thực hiện theo chuỗi từ khi mang thai đến sau sinh?", "options": ["Vì chỉ cần sinh mổ là con không nhiễm HIV", "Vì mẹ không cần xét nghiệm HIV", "Vì trẻ sẽ tự khỏi bệnh", "Vì phải kết hợp xét nghiệm sớm, điều trị ARV cho mẹ, chăm sóc khi sinh và nuôi con an toàn để giảm nguy cơ ở mọi thời điểm lây truyền"], "answer": 3, "explanation": "Lây từ mẹ sang con có thể xảy ra ở nhiều thời điểm, nên cần kết hợp xét nghiệm, điều trị ARV, chăm sóc khi sinh và nuôi con an toàn.", "id": "duck-h-10"},
    {"stall": "duck", "difficulty": "hard", "type": "short", "question": "Em đọc được thông tin trên mạng xã hội tiết lộ danh tính và tình trạng nhiễm HIV của một người trong trường, kèm theo lời lẽ miệt thị. Nếu là em, em sẽ làm gì?", "answer": "Em không chia sẻ, bình luận hay phát tán bài viết đó vì tiết lộ và miệt thị tình trạng nhiễm HIV là hành vi xâm phạm quyền riêng tư và bị pháp luật nghiêm cấm. Em báo cho thầy cô hoặc bố mẹ để cùng xử lý và yêu cầu gỡ nội dung xúc phạm. Em ủng hộ việc bảo vệ danh dự, nhân phẩm của người bị nêu tên và nhắc các bạn không lan truyền thông tin sai lệch.", "sampleAnswer": "Em không chia sẻ, bình luận hay phát tán bài viết đó vì tiết lộ và miệt thị tình trạng nhiễm HIV là hành vi xâm phạm quyền riêng tư và bị pháp luật nghiêm cấm. Em báo cho thầy cô hoặc bố mẹ để cùng xử lý và yêu cầu gỡ nội dung xúc phạm. Em ủng hộ việc bảo vệ danh dự, nhân phẩm của người bị nêu tên và nhắc các bạn không lan truyền thông tin sai lệch.", "keywords": ["không chia sẻ", "pháp luật nghiêm cấm", "báo cho thầy cô", "bảo vệ danh dự"], "explanation": "Tiết lộ và miệt thị tình trạng nhiễm HIV là hành vi trái pháp luật, xâm phạm quyền riêng tư; cần không lan truyền và báo người lớn.", "id": "duck-h-11"},
    {"stall": "duck", "difficulty": "hard", "type": "short", "question": "Một bạn trong nhóm em bị nhóm bạn khác đe dọa vì bạn từ chối tham gia vận chuyển một túi đồ lạ đổi lại số tiền lớn. Em sẽ giúp bạn thế nào?", "answer": "Em động viên bạn giữ vững lập trường không nhận việc làm mờ ám và khuyên bạn tuyệt đối không mở hay mang túi đồ đó đi, vì rất có thể liên quan đến ma túy và bị lợi dụng vào vận chuyển trái phép. Em cùng bạn báo ngay thầy cô và gia đình để được bảo vệ, đồng thời đề nghị nhà trường can thiệp với nhóm đe dọa. Em nhắc bạn rằng không ai có quyền ép buộc mình làm điều trái pháp luật.", "sampleAnswer": "Em động viên bạn giữ vững lập trường không nhận việc làm mờ ám và khuyên bạn tuyệt đối không mở hay mang túi đồ đó đi, vì rất có thể liên quan đến ma túy và bị lợi dụng vào vận chuyển trái phép. Em cùng bạn báo ngay thầy cô và gia đình để được bảo vệ, đồng thời đề nghị nhà trường can thiệp với nhóm đe dọa. Em nhắc bạn rằng không ai có quyền ép buộc mình làm điều trái pháp luật.", "keywords": ["không nhận việc", "ma túy", "báo ngay thầy cô", "trái pháp luật"], "explanation": "Bị lợi dụng vận chuyển đồ lạ có thể liên quan ma túy và vi phạm pháp luật; cần từ chối, báo người lớn và nhà trường để được bảo vệ.", "id": "duck-h-12"},
    {"stall": "duck", "difficulty": "hard", "type": "short", "question": "Một người bạn thân tiết lộ với em rằng bạn vừa được xét nghiệm HIV và kết quả dương tính, bạn rất sốc và định bỏ học. Em sẽ ứng xử thế nào?", "answer": "Em giữ bí mật thông tin này tuyệt đối vì đây là quyền riêng tư được pháp luật bảo vệ và là điều bạn tin tưởng ở em. Em trấn an bạn rằng nhiễm HIV không phải là dấu chấm hết, nếu điều trị ARV đều đặn bạn vẫn sống khỏe mạnh và tiếp tục học tập bình thường. Em cùng bạn tìm đến thầy cô, bố mẹ và cơ sở y tế để được tư vấn, điều trị và hỗ trợ tâm lý, đồng thời khuyên bạn không nên bỏ học.", "sampleAnswer": "Em giữ bí mật thông tin này tuyệt đối vì đây là quyền riêng tư được pháp luật bảo vệ và là điều bạn tin tưởng ở em. Em trấn an bạn rằng nhiễm HIV không phải là dấu chấm hết, nếu điều trị ARV đều đặn bạn vẫn sống khỏe mạnh và tiếp tục học tập bình thường. Em cùng bạn tìm đến thầy cô, bố mẹ và cơ sở y tế để được tư vấn, điều trị và hỗ trợ tâm lý, đồng thời khuyên bạn không nên bỏ học.", "keywords": ["giữ bí mật", "ARV", "sống khỏe mạnh", "không nên bỏ học"], "explanation": "Thông tin nhiễm HIV phải được bảo mật; điều trị ARV giúp sống khỏe mạnh nên cần động viên bạn tiếp tục học và tìm hỗ trợ.", "id": "duck-h-13"},
    {"stall": "duck", "difficulty": "hard", "type": "short", "question": "Em chứng kiến một anh lớn tuổi trong xóm rủ các em nhỏ thử hít keo hoặc uống loại nước lạ để cho vui. Vì sao hành vi này nguy hiểm và em sẽ làm gì?", "answer": "Em nhận ra đây là hành vi dụ dỗ sử dụng chất gây nghiện, có thể dẫn tới nghiện ma túy và tăng nguy cơ lây nhiễm HIV nếu chuyển sang tiêm chích chung bơm kim tiêm. Em lập tức ngăn các em nhỏ lại và khuyên các em tuyệt đối không thử, tránh xa người dụ dỗ. Em báo ngay cho bố mẹ, thầy cô hoặc người lớn đáng tin cậy để bảo vệ các em và xử lý người dụ dỗ.", "sampleAnswer": "Em nhận ra đây là hành vi dụ dỗ sử dụng chất gây nghiện, có thể dẫn tới nghiện ma túy và tăng nguy cơ lây nhiễm HIV nếu chuyển sang tiêm chích chung bơm kim tiêm. Em lập tức ngăn các em nhỏ lại và khuyên các em tuyệt đối không thử, tránh xa người dụ dỗ. Em báo ngay cho bố mẹ, thầy cô hoặc người lớn đáng tin cậy để bảo vệ các em và xử lý người dụ dỗ.", "keywords": ["chất gây nghiện", "ma túy", "tiêm chích", "báo ngay"], "explanation": "Dụ dỗ dùng chất gây nghiện có thể dẫn tới nghiện ma túy, và tiêm chích chung bơm kim tiêm làm tăng nguy cơ lây HIV; cần ngăn chặn và báo người lớn.", "id": "duck-h-14"},
    {"stall": "duck", "difficulty": "hard", "type": "short", "question": "Trong buổi tư vấn ở trường, một bạn hỏi: Nếu chỉ xét nghiệm khi thấy mình khỏe mạnh thì có sai không? Nếu em là người tư vấn, em sẽ giải thích thế nào?", "answer": "Em giải thích rằng nhiễm HIV có thể không có triệu chứng trong nhiều năm, nên cảm thấy khỏe mạnh không có nghĩa là không nhiễm. Vì vậy việc xét nghiệm nên dựa trên nguy cơ phơi nhiễm chứ không dựa vào cảm giác, và nếu có hành vi nguy cơ thì cần xét nghiệm để biết tình trạng của mình. Em nhấn mạnh xét nghiệm là tự nguyện, bảo mật và biết sớm giúp điều trị ARV kịp thời, cũng như giảm nguy cơ lây cho người khác.", "sampleAnswer": "Em giải thích rằng nhiễm HIV có thể không có triệu chứng trong nhiều năm, nên cảm thấy khỏe mạnh không có nghĩa là không nhiễm. Vì vậy việc xét nghiệm nên dựa trên nguy cơ phơi nhiễm chứ không dựa vào cảm giác, và nếu có hành vi nguy cơ thì cần xét nghiệm để biết tình trạng của mình. Em nhấn mạnh xét nghiệm là tự nguyện, bảo mật và biết sớm giúp điều trị ARV kịp thời, cũng như giảm nguy cơ lây cho người khác.", "keywords": ["không có triệu chứng", "nguy cơ phơi nhiễm", "tự nguyện", "điều trị ARV"], "explanation": "Nhiễm HIV có thể không triệu chứng nhiều năm; nên xét nghiệm dựa trên nguy cơ phơi nhiễm, và xét nghiệm là tự nguyện, bảo mật, giúp điều trị ARV kịp thời.", "id": "duck-h-15"},
    {"stall": "duck", "difficulty": "hard", "type": "short", "question": "Một bạn bị người khác gán ghép và gọi là đồ HIV chỉ vì bạn gầy và hay ốm, khiến bạn rất buồn và muốn nghỉ học. Em sẽ giúp bạn như thế nào?", "answer": "Em khẳng định với bạn rằng gầy và hay ốm không thể là căn cứ kết luận nhiễm HIV, chỉ có xét nghiệm mới xác định được và việc gọi tên miệt thị người khác là hành vi kỳ thị bị pháp luật nghiêm cấm. Em động viên bạn tiếp tục đi học, không để lời nói ác ý làm mình gục ngã. Em cùng bạn báo thầy cô để chấm dứt việc trêu chọc, đồng thời giúp bạn được kiểm tra sức khỏe nếu cần và bảo vệ quyền học tập của bạn.", "sampleAnswer": "Em khẳng định với bạn rằng gầy và hay ốm không thể là căn cứ kết luận nhiễm HIV, chỉ có xét nghiệm mới xác định được và việc gọi tên miệt thị người khác là hành vi kỳ thị bị pháp luật nghiêm cấm. Em động viên bạn tiếp tục đi học, không để lời nói ác ý làm mình gục ngã. Em cùng bạn báo thầy cô để chấm dứt việc trêu chọc, đồng thời giúp bạn được kiểm tra sức khỏe nếu cần và bảo vệ quyền học tập của bạn.", "keywords": ["kết luận nhiễm HIV", "kỳ thị", "nghiêm cấm", "báo thầy cô"], "explanation": "Không thể kết luận nhiễm HIV qua vẻ ngoài; gọi tên miệt thị là kỳ thị bị pháp luật nghiêm cấm, cần bảo vệ quyền học tập của bạn.", "id": "duck-h-16"},
    {"stall": "duck", "difficulty": "hard", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "HIV tấn công trực tiếp vào tế bào CD4 nên mất dần CD4 là nguyên nhân chính khiến hệ miễn dịch suy yếu.", "answer": true}, {"text": "Một người nhiễm HIV luôn có triệu chứng rõ ràng ngay sau vài ngày.", "answer": false}, {"text": "Trong giai đoạn cửa sổ, người nhiễm HIV vẫn có khả năng truyền vi-rút cho người khác.", "answer": true}], "explanation": "CD4 bị phá hủy gây suy giảm miễn dịch; nhiễm HIV có thể không triệu chứng nhiều năm; giai đoạn cửa sổ vẫn có nguy cơ lây truyền.", "id": "duck-h-17"},
    {"stall": "duck", "difficulty": "hard", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "Điều trị ARV đều đặn giúp tải lượng vi-rút giảm xuống mức không phát hiện được.", "answer": true}, {"text": "Khi tải lượng vi-rút dưới ngưỡng phát hiện thì người nhiễm chắc chắn không còn vi-rút trong cơ thể ở bất kỳ dịch nào.", "answer": false}, {"text": "Ngừng ARV đột ngột có thể làm vi-rút bùng phát và tăng nguy cơ kháng thuốc.", "answer": true}], "explanation": "ARV giúp ức chế vi-rút nhưng không loại bỏ hoàn toàn; dưới ngưỡng phát hiện ở máu không có nghĩa là hết vi-rút ở mọi nơi; ngừng thuốc tự ý rất nguy hiểm.", "id": "duck-h-18"},
    {"stall": "duck", "difficulty": "hard", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "Theo pháp luật Việt Nam, hành vi phân biệt đối xử với người nhiễm HIV bị nghiêm cấm.", "answer": true}, {"text": "Cơ sở y tế có thể tự ý công khai tên và kết quả xét nghiệm HIV của người bệnh cho mọi người.", "answer": false}, {"text": "Người nhiễm HIV có quyền được chăm sóc sức khỏe và bảo vệ danh dự, nhân phẩm.", "answer": true}, {"text": "Học sinh nhiễm HIV phải chuyển sang học riêng.", "answer": false}], "explanation": "Pháp luật nghiêm cấm kỳ thị, phân biệt đối xử và tiết lộ thông tin trái phép; người nhiễm HIV có đầy đủ quyền học tập, chăm sóc sức khỏe và được bảo vệ danh dự.", "id": "duck-h-19"},
    {"stall": "duck", "difficulty": "hard", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "PrEP giúp phòng nhiễm HIV cho người có nguy cơ cao khi dùng đúng chỉ định.", "answer": true}, {"text": "PEP phát huy hiệu quả tốt nhất khi được bắt đầu trong vòng 72 giờ sau phơi nhiễm.", "answer": true}, {"text": "PrEP và PEP có thể thay thế hoàn toàn việc dùng bao cao su trong mọi trường hợp.", "answer": false}], "explanation": "PrEP phòng trước, PEP dự phòng sau phơi nhiễm; cả hai đều quan trọng nhưng không thể thay thế hoàn toàn các biện pháp an toàn khác như bao cao su.", "id": "duck-h-20"},
    {"stall": "duck", "difficulty": "hard", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "Nếu mẹ nhiễm HIV được xét nghiệm và điều trị ARV đúng cách, nguy cơ lây cho con giảm đáng kể.", "answer": true}, {"text": "Một người từng xét nghiệm HIV âm tính thì suốt đời không thể nhiễm HIV.", "answer": false}, {"text": "Chia sẻ bơm kim tiêm là hành vi có nguy cơ lây nhiễm HIV qua đường máu.", "answer": true}], "explanation": "Điều trị dự phòng từ mẹ sang con hiệu quả cao; xét nghiệm âm tính chỉ phản ánh thời điểm đó; dùng chung bơm kim tiêm là nguy cơ lây qua đường máu.", "id": "duck-h-21"},
    {"stall": "duck", "difficulty": "hard", "type": "match", "question": "Ghép mỗi con đường lây nhiễm HIV với cách phòng tránh tương ứng.", "pairs": [{"left": "Đường máu (dùng chung kim tiêm)", "right": "Không dùng chung bơm kim tiêm, dao cạo, dụng cụ xăm chưa tiệt trùng"}, {"left": "Đường tình dục", "right": "Quan hệ tình dục an toàn, dùng bao cao su đúng cách"}, {"left": "Từ mẹ sang con", "right": "Xét nghiệm HIV khi mang thai và điều trị dự phòng theo hướng dẫn"}], "explanation": "Mỗi con đường lây có biện pháp phòng tương ứng; phòng từ mẹ sang con dựa vào xét nghiệm và điều trị dự phòng.", "id": "duck-h-22"},
    {"stall": "duck", "difficulty": "hard", "type": "match", "question": "Ghép mỗi khái niệm với định nghĩa đúng.", "pairs": [{"left": "PEP", "right": "Dự phòng bằng thuốc sau khi đã phơi nhiễm với HIV, cần dùng càng sớm càng tốt"}, {"left": "PrEP", "right": "Dự phòng bằng thuốc trước khi có nguy cơ phơi nhiễm HIV"}, {"left": "Tải lượng vi-rút", "right": "Lượng vi-rút HIV đo được trong máu người nhiễm"}], "explanation": "PEP dùng sau phơi nhiễm, PrEP dùng trước nguy cơ, còn tải lượng vi-rút là lượng vi-rút trong máu.", "id": "duck-h-23"},
    {"stall": "duck", "difficulty": "hard", "type": "match", "question": "Ghép mỗi hành vi với quy định pháp luật liên quan.", "pairs": [{"left": "Tiết lộ bí mật kết quả xét nghiệm HIV của người khác", "right": "Bị pháp luật nghiêm cấm vì xâm phạm quyền riêng tư"}, {"left": "Từ chối cho học sinh nhiễm HIV đi học", "right": "Là hành vi phân biệt đối xử trái pháp luật"}, {"left": "Người nhiễm HIV đi khám và điều trị ARV", "right": "Là quyền được chăm sóc sức khỏe, được pháp luật bảo vệ"}], "explanation": "Pháp luật bảo mật thông tin, cấm phân biệt đối xử và bảo đảm quyền chăm sóc sức khỏe cho người nhiễm HIV.", "id": "duck-h-24"},
    {"stall": "duck", "difficulty": "hard", "type": "match", "question": "Ghép mỗi giai đoạn của nhiễm HIV với đặc điểm tương ứng.", "pairs": [{"left": "Giai đoạn cửa sổ", "right": "Đã nhiễm nhưng xét nghiệm kháng thể chưa phát hiện, vẫn có thể lây"}, {"left": "Giai đoạn không triệu chứng", "right": "Không có biểu hiện rõ nhưng vi-rút vẫn hoạt động và phá hủy dần CD4"}, {"left": "Giai đoạn AIDS", "right": "Hệ miễn dịch suy yếu nặng, dễ mắc nhiều bệnh nhiễm trùng cơ hội"}], "explanation": "Nhiễm HIV trải qua nhiều giai đoạn: cửa sổ, không triệu chứng và AIDS khi miễn dịch suy yếu nặng.", "id": "duck-h-25"},
    {"stall": "duck", "difficulty": "hard", "type": "match", "question": "Ghép mỗi tình huống với cách ứng xử vừa an toàn vừa đúng pháp luật.", "pairs": [{"left": "Bạn bị kim tiêm bẩn đâm", "right": "Xử lý vết thương, báo người lớn và đến cơ sở y tế để dự phòng PEP sớm"}, {"left": "Người thân nhiễm HIV bị hàng xóm xa lánh", "right": "Giải thích, ủng hộ người thân và nhắc mọi người không kỳ thị"}, {"left": "Bạn bị dụ mang gói hàng lạ để lấy tiền", "right": "Từ chối dứt khoát, không mang và báo gia đình, thầy cô"}], "explanation": "Ứng xử an toàn và đúng pháp luật gồm xử lý phơi nhiễm sớm, chống kỳ thị và không tiếp tay cho hành vi trái phép.", "id": "duck-h-26"},
    {"stall": "duck", "difficulty": "hard", "type": "match", "question": "Ghép mỗi yếu tố với vai trò của nó trong phòng, chống HIV.", "pairs": [{"left": "Xét nghiệm HIV sớm", "right": "Giúp biết tình trạng để điều trị kịp thời và phòng lây cho người khác"}, {"left": "Điều trị ARV hiệu quả", "right": "Giảm tải lượng vi-rút, bảo vệ miễn dịch và giảm lây truyền"}, {"left": "Chống kỳ thị, bảo mật thông tin", "right": "Giúp người có nguy cơ chủ động xét nghiệm và điều trị"}], "explanation": "Xét nghiệm sớm, điều trị ARV hiệu quả và chống kỳ thị đều góp phần quan trọng vào phòng, chống HIV.", "id": "duck-h-27"},
    {"stall": "duck", "difficulty": "hard", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "HIV tấn công và phá hủy tế bào ___, làm hệ miễn dịch suy yếu dần; khi hệ miễn dịch suy yếu nặng, người bệnh dễ mắc các bệnh nhiễm trùng ___.", "blanks": ["CD4", "cơ hội"], "bank": ["CD4", "cơ hội", "hồng cầu", "di truyền"], "explanation": "HIV phá hủy tế bào CD4 khiến miễn dịch suy yếu, dẫn tới dễ mắc các bệnh nhiễm trùng cơ hội.", "id": "duck-h-28"},
    {"stall": "duck", "difficulty": "hard", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Để dự phòng sau phơi nhiễm, cần đến cơ sở y tế và dùng thuốc ___ trong vòng ___ giờ kể từ khi phơi nhiễm.", "blanks": ["PEP", "72"], "bank": ["PEP", "72", "24", "PrEP"], "explanation": "Dự phòng sau phơi nhiễm cần dùng PEP trong vòng 72 giờ kể từ khi phơi nhiễm, càng sớm càng tốt.", "id": "duck-h-29"},
    {"stall": "duck", "difficulty": "hard", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Kết quả xét nghiệm HIV phải được giữ ___, và hành vi phân biệt, ___ người nhiễm HIV bị pháp luật nghiêm cấm.", "blanks": ["bí mật", "kỳ thị"], "bank": ["bí mật", "kỳ thị", "công khai", "yêu thương"], "explanation": "Kết quả xét nghiệm HIV phải bảo mật, và phân biệt, kỳ thị người nhiễm HIV bị pháp luật nghiêm cấm.", "id": "duck-h-30"},
    {"stall": "duck", "difficulty": "hard", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Điều trị ARV đều đặn giúp tải lượng vi-rút giảm xuống dưới ngưỡng ___, nhờ đó bảo vệ các tế bào ___ và giảm nguy cơ lây truyền.", "blanks": ["phát hiện", "CD4"], "bank": ["phát hiện", "CD4", "huyết áp", "hồng cầu"], "explanation": "ARV giúp tải lượng vi-rút dưới ngưỡng phát hiện, bảo vệ tế bào CD4 và giảm nguy cơ lây truyền.", "id": "duck-h-31"},
    {"stall": "duck", "difficulty": "hard", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Trong các con đường lây HIV, đường ___ có nguy cơ lây cao nhất khi dùng chung bơm kim tiêm, còn đường từ mẹ sang con có thể phòng được bằng cách xét nghiệm và điều trị ___ cho mẹ.", "blanks": ["máu", "ARV"], "bank": ["máu", "ARV", "tình dục", "kháng sinh"], "explanation": "Đường máu có nguy cơ cao khi dùng chung bơm kim tiêm; phòng từ mẹ sang con dựa vào xét nghiệm và điều trị ARV cho mẹ.", "id": "duck-h-32"},
    {"stall": "duck", "difficulty": "hard", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Việc giữ bí mật thông tin người nhiễm HIV giúp họ yên tâm đi ___, từ đó được điều trị ___ kịp thời và giảm nguy cơ lây cho cộng đồng.", "blanks": ["xét nghiệm", "ARV"], "bank": ["xét nghiệm", "ARV", "nghỉ học", "trốn tránh"], "explanation": "Bảo mật thông tin giúp người nhiễm HIV yên tâm xét nghiệm, điều trị ARV kịp thời và giảm lây cho cộng đồng.", "id": "duck-h-33"},
  ];

  // ===== Quầy Bắn Bóng: shoot =====
  var shoot = [
    // ----- DỄ: 34 câu -----
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Chất gây nghiện nào dưới đây tác động trực tiếp lên não bộ?", "options": ["Nước khoáng", "Ma túy và các chất gây nghiện", "Sữa tươi", "Vi-ta-min C"], "answer": 1, "explanation": "Ma túy và các chất gây nghiện tác động trực tiếp lên hệ thần kinh trung ương, đặc biệt là não bộ.", "id": "shoot-e-01"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "'Bóng cười' mà giới trẻ hay sử dụng thực chất chứa khí gì?", "options": ["Khí ô-xy", "Khí các-bô-níc", "Khí ni-tơ oxit (N2O)", "Khí ni-tơ"], "answer": 2, "explanation": "Bóng cười chứa khí ni-tơ oxit, là chất gây ảo giác và gây nghiện nguy hiểm.", "id": "shoot-e-02"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Vì sao thuốc lá điện tử (pod) có thể gây nghiện?", "options": ["Vì chỉ chứa hương liệu trái cây", "Vì làm răng trắng hơn", "Vì có chứa ni-cô-tin và có thể bị tẩm chất gây nghiện", "Vì có tác dụng chữa bệnh"], "answer": 2, "explanation": "Thuốc lá điện tử chứa ni-cô-tin gây nghiện, lại có thể bị tẩm thêm ma túy tổng hợp.", "id": "shoot-e-03"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Ma túy 'tem giấy' (LSD) gây ra tác hại chính nào?", "options": ["Gây ảo giác mạnh và loạn thần", "Làm sáng mắt", "Tăng chiều cao", "Chữa mất ngủ"], "answer": 0, "explanation": "Tem giấy (LSD) là ma túy tổng hợp gây ảo giác rất mạnh, có thể dẫn đến loạn thần.", "id": "shoot-e-04"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Hệ thưởng của não hoạt động nhờ chất dẫn truyền thần kinh nào?", "options": ["Canxi", "Sắt", "Vi-ta-min", "Dopamine"], "answer": 3, "explanation": "Dopamine là chất dẫn truyền thần kinh giữ vai trò trung tâm trong hệ thưởng của não.", "id": "shoot-e-05"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Ngoài não bộ, ma túy còn gây hại nặng cho cơ quan nào?", "options": ["Chỉ móng tay", "Chỉ tóc", "Tim mạch, hô hấp, gan, thận", "Chỉ răng"], "answer": 2, "explanation": "Ma túy tàn phá nhiều cơ quan quan trọng như tim mạch, hô hấp, gan, thận.", "id": "shoot-e-06"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Từ ngày 1/1/2025, Quốc hội Việt Nam quyết định cấm loại sản phẩm nào?", "options": ["Thuốc lá điện tử và thuốc lá nung nóng", "Nước ngọt có ga", "Kẹo cao su", "Trà sữa"], "answer": 0, "explanation": "Từ 1/1/2025, Việt Nam cấm thuốc lá điện tử và thuốc lá nung nóng trên toàn quốc.", "id": "shoot-e-07"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Luật Phòng, chống ma túy hiện hành của Việt Nam được ban hành năm nào?", "options": ["Năm 1990", "Năm 2005", "Năm 2021", "Năm 2015"], "answer": 2, "explanation": "Luật Phòng, chống ma túy hiện hành của Việt Nam ban hành năm 2021.", "id": "shoot-e-08"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "'Nước vui' là loại ma túy thường bị kẻ xấu pha vào đâu?", "options": ["Trộn vào cơm", "Pha vào nước uống, đồ uống", "Bỏ vào cặp sách", "Bôi lên da"], "answer": 1, "explanation": "'Nước vui' thường bị pha vào đồ uống khiến người uống vô tình sử dụng ma túy.", "id": "shoot-e-09"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Ma túy trá hình thường được ngụy trang dưới dạng nào khiến học sinh dễ nhầm?", "options": ["Sách giáo khoa", "Bánh kẹo, nước uống, tem giấy", "Bút chì", "Thước kẻ"], "answer": 1, "explanation": "Ma túy trá hình được ngụy trang thành bánh kẹo, đồ uống, tem giấy để dễ dụ dỗ học sinh.", "id": "shoot-e-10"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Người sử dụng ma túy lâu ngày thường có biểu hiện gì?", "options": ["Học giỏi hơn", "Khỏe mạnh hơn", "Suy giảm trí nhớ, mất kiểm soát hành vi", "Vui vẻ thường xuyên"], "answer": 2, "explanation": "Ma túy làm hủy hoại não, gây suy giảm trí nhớ và mất kiểm soát hành vi.", "id": "shoot-e-11"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Ma túy gây nghiện nhanh chủ yếu do tác động lên đâu?", "options": ["Hệ thưởng của não bộ", "Xương khớp", "Móng tay", "Màu da"], "answer": 0, "explanation": "Ma túy kích thích hệ thưởng của não, tạo khoái cảm giả tạo và gây lệ thuộc.", "id": "shoot-e-12"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Khói thuốc lá điện tử có thể gây hại cho ai?", "options": ["Chỉ người hút", "Cả người hút và người hít phải khói", "Chỉ người già", "Không ai"], "answer": 1, "explanation": "Khói thuốc lá điện tử gây hại cho cả người hút và người hít phải khói.", "id": "shoot-e-13"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "'Cỏ Mỹ' là tên gọi của loại ma túy có nguồn gốc từ đâu?", "options": ["Từ rau muống", "Từ gạo", "Từ hoa hồng", "Từ các loại thảo mộc được tẩm chất gây ảo giác"], "answer": 3, "explanation": "'Cỏ Mỹ' là thảo mộc khô được tẩm chất gây ảo giác tổng hợp, rất nguy hiểm.", "id": "shoot-e-14"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Việc tàng trữ, mua bán ma túy ở Việt Nam được pháp luật quy định thế nào?", "options": ["Được phép nếu số lượng nhỏ", "Nghiêm cấm và bị xử lý theo pháp luật", "Chỉ cấm người lớn", "Không ai quan tâm"], "answer": 1, "explanation": "Luật Phòng, chống ma túy nghiêm cấm tàng trữ, mua bán trái phép chất ma túy.", "id": "shoot-e-15"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Vì sao ma túy làm người dùng mất kiểm soát hành vi?", "options": ["Vì ma túy làm hỏng chức năng điều khiển của não bộ", "Vì ma túy làm tay yếu", "Vì ma túy làm mắt mờ", "Vì ma túy làm tóc dài"], "answer": 0, "explanation": "Ma túy phá hỏng khả năng điều khiển, kiểm soát hành vi của não bộ.", "id": "shoot-e-16"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Bóng cười khi hít vào có thể gây hậu quả gì trước mắt?", "options": ["Làm da mịn", "Thiếu ô-xy não, chóng mặt, ngất", "Chữa đau đầu", "Tăng trí nhớ"], "answer": 1, "explanation": "Hít bóng cười gây thiếu ô-xy não, chóng mặt, thậm chí ngất và tổn thương thần kinh.", "id": "shoot-e-17"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "'Shisha' là một cách sử dụng chất gây nghiện qua đường nào?", "options": ["Tiêm vào mạch máu", "Uống trực tiếp", "Hút qua bình nước", "Bôi lên da"], "answer": 2, "explanation": "Shisha là cách hút thuốc qua bình nước, chứa nicotin và nhiều tạp chất độc hại.", "id": "shoot-e-18"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Những sản phẩm 'tinh dầu' trôi nổi, không rõ nguồn gốc có nguy cơ gì?", "options": ["Chắc chắn vô hại", "Giúp thơm phòng", "Giúp học giỏi", "Có thể bị pha ma túy hoặc chất gây nghiện"], "answer": 3, "explanation": "Tinh dầu trôi nổi không nhãn mác dễ bị pha chất gây nghiện, ma túy.", "id": "shoot-e-19"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Ma túy gây hại cho hệ hô hấp như thế nào?", "options": ["Làm phổi chắc khỏe hơn", "Gây tổn thương phổi, khó thở, suy hô hấp", "Làm mũi thính hơn", "Không ảnh hưởng gì"], "answer": 1, "explanation": "Ma túy làm tổn thương phổi, gây khó thở và suy hô hấp.", "id": "shoot-e-20"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Hậu quả pháp lý đối với người sử dụng ma túy là gì?", "options": ["Chỉ bị nhắc nhở", "Bị xử lý theo pháp luật và có thể phải cai nghiện bắt buộc", "Được khen thưởng", "Không bị gì"], "answer": 1, "explanation": "Người sử dụng ma túy bị xử lý theo pháp luật và có thể phải cai nghiện bắt buộc.", "id": "shoot-e-21"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Vì sao ma túy còn gây hại về kinh tế cho gia đình và xã hội?", "options": ["Vì tốn tiền mua ma túy, giảm khả năng lao động và tốn chi phí điều trị", "Vì làm người ta tiết kiệm hơn", "Vì ma túy rẻ tiền", "Vì ma túy tạo việc làm"], "answer": 0, "explanation": "Nghiện ma túy tiêu tốn tiền của, giảm sức lao động và tăng chi phí điều trị, cai nghiện.", "id": "shoot-e-22"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Chất gây nghiện nào sau đây bị cấm ở Việt Nam từ ngày 1/1/2025?", "options": ["Cà phê", "Trà xanh", "Thuốc lá nung nóng", "Nước lọc"], "answer": 2, "explanation": "Thuốc lá nung nóng cùng thuốc lá điện tử đã bị Việt Nam cấm từ 1/1/2025.", "id": "shoot-e-23"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Ma túy tác động lên não bộ có thể gây ra hậu quả tinh thần nào?", "options": ["Luôn vui vẻ", "Bình tĩnh hơn", "Tự tin hơn", "Lo âu, trầm cảm, loạn thần"], "answer": 3, "explanation": "Ma túy gây rối loạn tinh thần như lo âu, trầm cảm, loạn thần.", "id": "shoot-e-24"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Đối tượng nào dễ bị kẻ xấu dụ dỗ sử dụng ma túy trá hình?", "options": ["Các bạn trẻ, học sinh vì tò mò, thiếu hiểu biết", "Chỉ người già", "Chỉ người nước ngoài", "Chỉ người lớn tuổi"], "answer": 0, "explanation": "Các bạn trẻ, học sinh dễ bị dụ dỗ vì tò mò và chưa hiểu rõ tác hại của ma túy.", "id": "shoot-e-25"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Cách phòng tránh ma túy tốt nhất cho học sinh là gì?", "options": ["Thử một lần cho biết", "Học hiểu về tác hại, từ chối mọi lời rủ rê, không thử dù chỉ một lần", "Nhận quà từ người lạ", "Đi một mình ở nơi vắng"], "answer": 1, "explanation": "Hiểu rõ tác hại, kiên quyết từ chối và không thử dù chỉ một lần là cách phòng tránh tốt nhất.", "id": "shoot-e-26"},
    {"stall": "shoot", "difficulty": "easy", "type": "short", "question": "Trên đường đi học về, một người lạ đưa cho Nam một viên 'kẹo' màu sắc sặc sỡ và nói là kẹo thơm ngon miễn phí. Nếu là Nam, em sẽ làm gì?", "answer": "Em không nhận kẹo vì không rõ nguồn gốc, có thể là ma túy trá hình; em từ chối dứt khoát, không ăn thử và đi ngay đến chỗ đông người, báo cho bố mẹ hoặc thầy cô.", "sampleAnswer": "Em không nhận kẹo vì không rõ nguồn gốc, có thể là ma túy trá hình; em từ chối dứt khoát, không ăn thử và đi ngay đến chỗ đông người, báo cho bố mẹ hoặc thầy cô.", "keywords": ["không nhận", "từ chối", "không ăn thử", "bố mẹ"], "explanation": "Kẹo do người lạ cho có thể là ma túy trá hình; cần từ chối, không thử và báo người lớn tin cậy.", "id": "shoot-e-27"},
    {"stall": "shoot", "difficulty": "easy", "type": "short", "question": "Bạn thân của em khoe có 'nước vui' pha sẵn trong chai nước ngọt và rủ em uống thử cho vui. Em sẽ xử lý thế nào?", "answer": "Em từ chối uống, giải thích cho bạn rằng 'nước vui' là ma túy trá hình gây ảo giác và nguy hiểm; em khuyên bạn không dùng và báo cho thầy cô hoặc người lớn để cùng giúp bạn.", "sampleAnswer": "Em từ chối uống, giải thích cho bạn rằng 'nước vui' là ma túy trá hình gây ảo giác và nguy hiểm; em khuyên bạn không dùng và báo cho thầy cô hoặc người lớn để cùng giúp bạn.", "keywords": ["từ chối", "giải thích", "khuyên bạn", "báo cho thầy cô"], "explanation": "'Nước vui' là ma túy trá hình; cần từ chối, khuyên bạn dừng lại và báo người lớn.", "id": "shoot-e-28"},
    {"stall": "shoot", "difficulty": "easy", "type": "short", "question": "Nam phát hiện trong cặp của bạn cùng lớp có mấy chiếc 'tem giấy' hình thù lạ. Nếu là Nam, em sẽ làm gì?", "answer": "Em không tự ý xử lý mà báo ngay cho thầy cô chủ nhiệm và bố mẹ bạn, vì tem giấy là ma túy gây ảo giác; em giữ bình tĩnh, không thử và không tò mò.", "sampleAnswer": "Em không tự ý xử lý mà báo ngay cho thầy cô chủ nhiệm và bố mẹ bạn, vì tem giấy là ma túy gây ảo giác; em giữ bình tĩnh, không thử và không tò mò.", "keywords": ["báo ngay", "thầy cô", "không thử", "không tò mò"], "explanation": "Tem giấy là ma túy gây ảo giác; học sinh cần báo người lớn, không tự thử hay tò mò.", "id": "shoot-e-29"},
    {"stall": "shoot", "difficulty": "easy", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "Ma túy tác động trực tiếp lên não bộ và hệ thần kinh.", "answer": true}, {"text": "Chỉ người lớn mới bị nghiện ma túy.", "answer": false}, {"text": "Hút thuốc lá điện tử hoàn toàn không gây hại cho sức khỏe.", "answer": false}], "explanation": "Ma túy gây nghiện ở mọi lứa tuổi và tác động mạnh lên não; thuốc lá điện tử cũng gây hại sức khỏe.", "id": "shoot-e-30"},
    {"stall": "shoot", "difficulty": "easy", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "Bóng cười (khí ni-tơ oxit) có thể gây thiếu ô-xy não.", "answer": true}, {"text": "Kẹo, nước uống do người lạ cho luôn an toàn.", "answer": false}, {"text": "'Tem giấy' (LSD) là một loại ma túy gây ảo giác.", "answer": true}], "explanation": "Bóng cười gây thiếu ô-xy não; đồ người lạ cho có thể là ma túy trá hình; tem giấy là ma túy gây ảo giác.", "id": "shoot-e-31"},
    {"stall": "shoot", "difficulty": "easy", "type": "match", "question": "Ghép mỗi chất gây nghiện với tác hại chính tương ứng.", "pairs": [{"left": "Thuốc lá điện tử (pod)", "right": "Gây nghiện ni-cô-tin, hại phổi"}, {"left": "Bóng cười (ni-tơ oxit)", "right": "Gây thiếu ô-xy não, ngất"}, {"left": "Tem giấy (LSD)", "right": "Gây ảo giác mạnh, loạn thần"}], "explanation": "Các chất gây nghiện thế hệ mới đều gây hại nặng cho não bộ và sức khỏe.", "id": "shoot-e-32"},
    {"stall": "shoot", "difficulty": "easy", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Ma túy tác động mạnh lên hệ ___, gây nghiện và hủy hoại ___ khỏe.", "blanks": ["thần kinh", "sức"], "bank": ["thần kinh", "sức", "tiêu hóa", "xương"], "explanation": "Ma túy tấn công hệ thần kinh trung ương, gây nghiện và hủy hoại sức khỏe.", "id": "shoot-e-33"},
    {"stall": "shoot", "difficulty": "easy", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Từ ngày 1/1/2025, Việt Nam quyết định cấm thuốc lá ___ và thuốc lá ___ trên toàn quốc.", "blanks": ["điện tử", "nung nóng"], "bank": ["điện tử", "nung nóng", "truyền thống", "thảo dược"], "explanation": "Từ 1/1/2025, Việt Nam cấm thuốc lá điện tử và thuốc lá nung nóng trên toàn quốc.", "id": "shoot-e-34"},
    // ----- TRUNG BÌNH: 33 câu -----
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Vì sao ma túy gây nghiện rất nhanh ở người trẻ?", "options": ["Vì ma túy kích thích mạnh hệ thưởng của não, làm não quen và đòi liều cao hơn", "Vì ma túy làm tóc mọc nhanh hơn", "Vì ma túy cung cấp thêm canxi cho xương", "Vì ma túy làm da trắng hơn"], "answer": 0, "explanation": "Ma túy tác động vào hệ thưởng (dopamine) của não, gây khoái cảm giả tạo; não dần lệ thuộc nên phải tăng liều, dẫn đến nghiện.", "id": "shoot-m-01"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Cơ chế gây khoái cảm giả tạo của ma túy là gì?", "options": ["Ức chế hệ tiêu hóa", "Giải phóng lượng lớn dopamine ở hệ thưởng của não", "Tăng hấp thu canxi", "Làm chậm nhịp tim"], "answer": 1, "explanation": "Ma túy làm giải phóng ồ ạt dopamine ở hệ thưởng, tạo khoái cảm giả tạo.", "id": "shoot-m-02"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Vì sao người nghiện phải tăng liều dùng ma túy?", "options": ["Vì cơ thể quen và giảm đáp ứng, cần nhiều hơn để đạt cảm giác cũ", "Vì ma túy bị pha loãng dần", "Vì người dùng cao lớn hơn", "Vì ma túy hết hạn"], "answer": 0, "explanation": "Não dần quen với chất gây nghiện (nhờn thuốc), phải tăng liều mới đạt cảm giác như trước.", "id": "shoot-m-03"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "'Loạn thần' do ma túy gây ra được hiểu là gì?", "options": ["Tình trạng khỏe mạnh hơn", "Tình trạng thông minh đột xuất", "Tình trạng rối loạn nhận thức, hoang tưởng, ảo giác, mất kiểm soát", "Tình trạng ngủ ngon hơn"], "answer": 2, "explanation": "Loạn thần là rối loạn nhận thức, hoang tưởng, ảo giác và mất kiểm soát hành vi.", "id": "shoot-m-04"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Ma túy ảnh hưởng đến trí nhớ như thế nào?", "options": ["Cải thiện trí nhớ", "Hủy hoại tế bào não, gây suy giảm trí nhớ", "Không ảnh hưởng", "Tăng khả năng ghi nhớ"], "answer": 1, "explanation": "Ma túy hủy hoại tế bào não, gây suy giảm trí nhớ và khả năng tập trung.", "id": "shoot-m-05"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Vì sao 'nước vui' gây nguy hiểm khi pha vào đồ uống?", "options": ["Vì làm nước ngon hơn", "Vì bổ sung vi-ta-min", "Vì giúp tỉnh táo", "Vì người uống không biết mình đã dùng ma túy, dễ mất kiểm soát và bị lợi dụng"], "answer": 3, "explanation": "Người uống không biết mình đã dùng ma túy nên dễ mất kiểm soát, bị lợi dụng.", "id": "shoot-m-06"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Khí ni-tơ oxit trong bóng cười tác động lên cơ thể thế nào?", "options": ["Tăng cường ô-xy cho não", "Cạnh tranh loại ô-xy, gây thiếu ô-xy não, tổn thương thần kinh", "Làm phổi mạnh hơn", "Cải thiện thị lực"], "answer": 1, "explanation": "Ni-tơ oxit cạnh tranh loại ô-xy trong máu, gây thiếu ô-xy não và tổn thương thần kinh.", "id": "shoot-m-07"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Vì sao thuốc lá điện tử thế hệ mới lại nguy hiểm hơn thuốc lá thường ở một số mặt?", "options": ["Vì rẻ hơn nên ai cũng hút", "Vì không có ni-cô-tin", "Vì có thể bị tẩm ma túy tổng hợp và hương liệu độc hại, dễ che giấu nguồn gốc", "Vì có mùi thơm dễ chịu"], "answer": 2, "explanation": "Pod có thể bị tẩm ma túy tổng hợp, hương liệu độc hại và dễ che giấu nguồn gốc.", "id": "shoot-m-08"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Ma túy tác động lên tim mạch gây ra hậu quả gì?", "options": ["Làm tim khỏe hơn", "Gây tăng nhịp tim, tăng huyết áp, rối loạn nhịp, nguy cơ đột quỵ", "Làm máu chảy chậm", "Không ảnh hưởng tim"], "answer": 1, "explanation": "Ma túy kích thích quá mức tim mạch, gây rối loạn nhịp và nguy cơ đột quỵ.", "id": "shoot-m-09"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "'Cỏ Mỹ' thường được tẩm chất gì khiến người hút bị ngộ độc?", "options": ["Đường", "Chất gây ảo giác tổng hợp", "Muối", "Nước cốt dừa"], "answer": 1, "explanation": "'Cỏ Mỹ' là thảo mộc tẩm chất gây ảo giác tổng hợp, dễ gây ngộ độc.", "id": "shoot-m-10"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Vì sao thanh thiếu niên khi hút 'shisha' dễ bị nghiện?", "options": ["Vì shisha là thuốc bổ", "Vì shisha không có chất gì", "Vì khói shisha chứa nicotin, hương liệu và tạp chất gây nghiện", "Vì shisha chỉ có nước"], "answer": 2, "explanation": "Khói shisha chứa nicotin, hương liệu và tạp chất gây nghiện, độc hại.", "id": "shoot-m-11"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Hậu quả xã hội của nghiện ma túy là gì?", "options": ["Xã hội giàu lên", "Giảm tội phạm", "Gia đình hạnh phúc hơn", "Gia tăng tội phạm, tan vỡ gia đình, gánh nặng cho xã hội"], "answer": 3, "explanation": "Nghiện ma túy làm gia tăng tội phạm, tan vỡ gia đình và thành gánh nặng cho xã hội.", "id": "shoot-m-12"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Vì sao ma túy gây hại cho tuổi học đường đặc biệt nghiêm trọng?", "options": ["Vì học sinh không có tiền", "Vì não đang phát triển, bị tác động sẽ tổn thương lâu dài, ảnh hưởng học tập", "Vì học sinh hay ốm", "Vì học sinh thích chơi"], "answer": 1, "explanation": "Não học sinh đang phát triển, ma túy gây tổn thương lâu dài, ảnh hưởng học tập và tương lai.", "id": "shoot-m-13"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Vì sao tinh dầu trôi nổi gắn vào thuốc lá điện tử có thể là 'bẫy' ma túy?", "options": ["Vì tinh dầu đắt tiền", "Vì tinh dầu thơm lâu", "Vì không có nhãn mác, thành phần rõ ràng, dễ bị pha chất gây nghiện", "Vì tinh dầu làm sạch không khí"], "answer": 2, "explanation": "Tinh dầu trôi nổi không nhãn mác, thành phần không rõ nên dễ bị pha chất gây nghiện.", "id": "shoot-m-14"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Nhóm cơ quan nào bị ma túy làm tổn thương gây hậu quả nặng cho chức năng sống?", "options": ["Chỉ móng chân", "Chỉ lông mi", "Chỉ da đầu", "Tim, não, gan, phổi, thận"], "answer": 3, "explanation": "Ma túy tàn phá tim, não, gan, phổi, thận, đe dọa chức năng sống.", "id": "shoot-m-15"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Việc 'thử một lần cho biết' rồi dừng lại có thực sự an toàn không?", "options": ["An toàn tuyệt đối", "Không, chỉ một lần cũng có thể gây ngộ độc, sốc thuốc và khởi đầu nghiện", "Chỉ nguy hiểm với người già", "Không cần quan tâm"], "answer": 1, "explanation": "Chỉ một lần cũng có thể gây ngộ độc, sốc thuốc và là khởi đầu của nghiện.", "id": "shoot-m-16"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Vì sao ma túy tổng hợp thế hệ mới đặc biệt nguy hiểm?", "options": ["Vì giá rẻ", "Vì dễ mua", "Vì độc tính mạnh, biến chất nhanh, dễ ngụy trang, khó kiểm soát", "Vì nhẹ hơn"], "answer": 2, "explanation": "Ma túy tổng hợp thế hệ mới có độc tính mạnh, thành phần biến đổi nhanh và dễ ngụy trang.", "id": "shoot-m-17"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Theo Luật Phòng, chống ma túy 2021, hành vi mua bán trái phép chất ma túy bị xử lý ra sao?", "options": ["Không bị xử lý", "Chỉ bị phạt tiền nhẹ", "Bị nghiêm cấm và xử lý theo pháp luật, kể cả hình sự", "Được phép"], "answer": 2, "explanation": "Mua bán trái phép chất ma túy bị nghiêm cấm và xử lý theo pháp luật, có thể bị truy cứu hình sự.", "id": "shoot-m-18"},
    {"stall": "shoot", "difficulty": "medium", "type": "short", "question": "Một nhóm anh lớn đưa cho Phong điếu thuốc lá điện tử 'tinh dầu thư giãn' và chê Phong nhát. Nếu là Phong, em sẽ xử lý thế nào?", "answer": "Em từ chối dứt khoát và không nhận điếu nào; không thử dù bị chê nhát, rời khỏi nơi đó ngay đến chỗ đông người có thầy cô và báo cho người lớn tin cậy.", "sampleAnswer": "Em từ chối dứt khoát và không nhận điếu nào; không thử dù bị chê nhát, rời khỏi nơi đó ngay đến chỗ đông người có thầy cô và báo cho người lớn tin cậy.", "keywords": ["từ chối", "không thử", "rời khỏi", "báo cho người lớn"], "explanation": "Thuốc lá điện tử có thể bị tẩm chất gây nghiện/ma túy; bị chê 'nhát' không quan trọng bằng sức khỏe và tương lai.", "id": "shoot-m-19"},
    {"stall": "shoot", "difficulty": "medium", "type": "short", "question": "Bạn cùng bàn bị một người lạ mặt rủ vận chuyển một gói hàng nhỏ 'không cần biết bên trong' với tiền công cao và nhờ em giữ kín. Em sẽ làm gì?", "answer": "Em khuyên bạn từ chối ngay vì có thể là ma túy, vận chuyển là phạm pháp; em không giúp che giấu mà báo cho bố mẹ và thầy cô để kịp thời ngăn bạn.", "sampleAnswer": "Em khuyên bạn từ chối ngay vì có thể là ma túy, vận chuyển là phạm pháp; em không giúp che giấu mà báo cho bố mẹ và thầy cô để kịp thời ngăn bạn.", "keywords": ["từ chối ngay", "ma túy", "che giấu", "báo cho bố mẹ"], "explanation": "Vận chuyển thuê gói hàng bí mật rất có thể là vận chuyển ma túy, một hành vi phạm pháp.", "id": "shoot-m-20"},
    {"stall": "shoot", "difficulty": "medium", "type": "short", "question": "Trong buổi tiệc sinh nhật ở nhà một người quen, có bạn mời Hùng hít bóng cười vì 'chỉ cho vui, không sao đâu'. Hùng nên làm gì?", "answer": "Em từ chối dùng bóng cười, giải thích rằng hít ni-tơ oxit gây thiếu ô-xy não và nguy hiểm; em khuyên các bạn không dùng và báo cho người lớn.", "sampleAnswer": "Em từ chối dùng bóng cười, giải thích rằng hít ni-tơ oxit gây thiếu ô-xy não và nguy hiểm; em khuyên các bạn không dùng và báo cho người lớn.", "keywords": ["từ chối", "giải thích", "khuyên các bạn", "báo cho người lớn"], "explanation": "Bóng cười gây thiếu ô-xy não và tổn thương thần kinh, không hề vô hại như tưởng.", "id": "shoot-m-21"},
    {"stall": "shoot", "difficulty": "medium", "type": "short", "question": "Em vô tình thấy bài đăng bán 'kẹo vui', 'nước vui' trên mạng với lời quảng cáo hấp dẫn. Em sẽ xử lý thế nào?", "answer": "Em không tò mò, không liên hệ mua; em báo cho bố mẹ, thầy cô và có thể báo cơ quan chức năng vì đây là ma túy trá hình bị pháp luật nghiêm cấm.", "sampleAnswer": "Em không tò mò, không liên hệ mua; em báo cho bố mẹ, thầy cô và có thể báo cơ quan chức năng vì đây là ma túy trá hình bị pháp luật nghiêm cấm.", "keywords": ["không tò mò", "không liên hệ", "báo cho bố mẹ", "báo cơ quan chức năng"], "explanation": "'Kẹo vui', 'nước vui' là ma túy trá hình; cần tránh xa và báo người lớn, cơ quan chức năng.", "id": "shoot-m-22"},
    {"stall": "shoot", "difficulty": "medium", "type": "short", "question": "Một bạn rủ em 'thử thuốc lá điện tử cho oai' vì cho rằng nó không độc hại như thuốc lá thường. Em phản ứng thế nào?", "answer": "Em từ chối và giải thích rằng thuốc lá điện tử chứa ni-cô-tin gây nghiện, có thể bị tẩm ma túy và từ 1/1/2025 đã bị Việt Nam cấm.", "sampleAnswer": "Em từ chối và giải thích rằng thuốc lá điện tử chứa ni-cô-tin gây nghiện, có thể bị tẩm ma túy và từ 1/1/2025 đã bị Việt Nam cấm.", "keywords": ["từ chối", "giải thích", "ni-cô-tin", "bị Việt Nam cấm"], "explanation": "Thuốc lá điện tử chứa ni-cô-tin và có thể bị tẩm ma túy, đã bị Việt Nam cấm từ 1/1/2025.", "id": "shoot-m-23"},
    {"stall": "shoot", "difficulty": "medium", "type": "short", "question": "Em ngửi thấy mùi 'cỏ' lạ nồng nặc phát ra từ góc lớp sau giờ ra chơi. Nghi có bạn dùng chất gây nghiện, em sẽ làm gì?", "answer": "Em không im lặng mà báo ngay cho thầy cô để kiểm tra, đồng thời nhẹ nhàng hỏi và khuyên bạn dừng lại, không dùng 'cỏ Mỹ' vì rất nguy hiểm.", "sampleAnswer": "Em không im lặng mà báo ngay cho thầy cô để kiểm tra, đồng thời nhẹ nhàng hỏi và khuyên bạn dừng lại, không dùng 'cỏ Mỹ' vì rất nguy hiểm.", "keywords": ["báo ngay", "thầy cô", "khuyên bạn", "cỏ Mỹ"], "explanation": "'Cỏ Mỹ' là thảo mộc tẩm chất gây ảo giác rất nguy hiểm; cần báo người lớn kịp thời.", "id": "shoot-m-24"},
    {"stall": "shoot", "difficulty": "medium", "type": "short", "question": "Có người nhờ em giữ hộ một chiếc hộp 'quà' trong cặp tới hôm sau mà không cho biết bên trong. Em có nên đồng ý không?", "answer": "Em không đồng ý giữ hộ vì có thể là ma túy, tàng trữ là vi phạm pháp luật; em nói rõ em không nhận và báo cho người lớn tin cậy.", "sampleAnswer": "Em không đồng ý giữ hộ vì có thể là ma túy, tàng trữ là vi phạm pháp luật; em nói rõ em không nhận và báo cho người lớn tin cậy.", "keywords": ["không đồng ý", "ma túy", "vi phạm pháp luật", "báo cho người lớn"], "explanation": "Nhận giữ đồ bí mật của người lạ có thể là tàng trữ ma túy, là hành vi vi phạm pháp luật.", "id": "shoot-m-25"},
    {"stall": "shoot", "difficulty": "medium", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "Ma túy tác động trực tiếp lên hệ thần kinh, đặc biệt là não bộ.", "answer": true}, {"text": "Chỉ người lớn mới có thể bị nghiện ma túy.", "answer": false}, {"text": "Bóng cười (khí ni-tơ oxit) được giới trẻ dùng như một chất gây ảo giác, gây nghiện.", "answer": true}], "explanation": "Ma túy gây nghiện ở mọi lứa tuổi và tác động mạnh lên não; bóng cười là chất gây nghiện nguy hiểm.", "id": "shoot-m-26"},
    {"stall": "shoot", "difficulty": "medium", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "Ma túy giải phóng dopamine quá mức khiến não bị rối loạn hệ thưởng.", "answer": true}, {"text": "Thuốc lá điện tử không chứa ni-cô-tin nên không gây nghiện.", "answer": false}, {"text": "Sử dụng 'nước vui' có thể gây ảo giác và mất kiểm soát hành vi.", "answer": true}], "explanation": "Ma túy làm rối loạn hệ thưởng dopamine; thuốc lá điện tử có ni-cô-tin gây nghiện; 'nước vui' gây ảo giác, mất kiểm soát.", "id": "shoot-m-27"},
    {"stall": "shoot", "difficulty": "medium", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "Ma túy chỉ gây hại cho sức khỏe mà không ảnh hưởng đến kinh tế gia đình.", "answer": false}, {"text": "Vận chuyển thuê chất ma túy là hành vi phạm pháp.", "answer": true}, {"text": "Tem giấy (LSD) gây ảo giác mạnh và có thể dẫn tới loạn thần.", "answer": true}], "explanation": "Nghiện ma túy gây hại cả sức khỏe lẫn kinh tế gia đình; vận chuyển ma túy là phạm pháp; tem giấy gây ảo giác, loạn thần.", "id": "shoot-m-28"},
    {"stall": "shoot", "difficulty": "medium", "type": "match", "question": "Ghép mỗi chất gây nghiện với cơ chế hoặc tác hại chính tương ứng.", "pairs": [{"left": "Ma túy kích thích", "right": "Giải phóng dopamine, gây khoái cảm giả tạo và nghiện"}, {"left": "Ma túy gây ảo giác", "right": "Làm sai lệch giác quan, thấy và nghe không thật"}, {"left": "Thuốc lá điện tử", "right": "Gây nghiện nicotin, hại phổi và tim"}, {"left": "'Nước vui'", "right": "Gây mất kiểm soát hành vi, dễ bị lợi dụng"}], "explanation": "Mỗi nhóm chất gây nghiện có cơ chế tác động và tác hại đặc trưng lên cơ thể, thần kinh.", "id": "shoot-m-29"},
    {"stall": "shoot", "difficulty": "medium", "type": "match", "question": "Ghép mỗi hậu quả với nguyên nhân tương ứng.", "pairs": [{"left": "Suy giảm trí nhớ, kém tập trung", "right": "Tế bào não bị hủy hoại do ma túy"}, {"left": "Rối loạn nhịp tim, đột quỵ", "right": "Ma túy kích thích quá mức hệ tim mạch"}, {"left": "Suy hô hấp, tổn thương phổi", "right": "Khói và chất độc vào đường thở"}], "explanation": "Ma túy gây hại não, tim mạch và hô hấp qua các cơ chế khác nhau.", "id": "shoot-m-30"},
    {"stall": "shoot", "difficulty": "medium", "type": "match", "question": "Ghép mỗi tình huống với cách xử lý phù hợp.", "pairs": [{"left": "Bạn rủ hút pod lạ", "right": "Từ chối dứt khoát và báo thầy cô"}, {"left": "Người lạ cho kẹo", "right": "Không nhận, không ăn và rời đi"}, {"left": "Bạn bị rủ vận chuyển hàng lạ", "right": "Khuyên bạn từ chối và báo người lớn"}], "explanation": "Trước nguy cơ ma túy, học sinh cần từ chối, tránh xa và báo người lớn tin cậy.", "id": "shoot-m-31"},
    {"stall": "shoot", "difficulty": "medium", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Ma túy làm não giải phóng quá nhiều ___, gây khoái cảm giả tạo, khiến người dùng bị ___ và phải tăng liều.", "blanks": ["dopamine", "nghiện"], "bank": ["dopamine", "nghiện", "canxi", "buồn ngủ"], "explanation": "Ma túy làm giải phóng ồ ạt dopamine, gây khoái cảm giả tạo và dẫn đến nghiện.", "id": "shoot-m-32"},
    {"stall": "shoot", "difficulty": "medium", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Hít bóng cười (khí ___) có thể gây ___ ô-xy não, dẫn đến ngất và tổn thương thần kinh.", "blanks": ["ni-tơ oxit", "thiếu"], "bank": ["ni-tơ oxit", "thiếu", "ô-xy giàu", "thừa"], "explanation": "Khí ni-tơ oxit trong bóng cười gây thiếu ô-xy não, dẫn đến ngất và tổn thương thần kinh.", "id": "shoot-m-33"},
    // ----- KHÓ: 33 câu -----
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Phân tích vì sao người nghiện ma túy dù biết hại vẫn không thể dừng lại?", "options": ["Vì họ lười biếng", "Vì ma túy làm thay đổi cấu trúc và chức năng não, làm mất kiểm soát ý chí", "Vì họ không hiểu biết", "Vì họ thích tiêu tiền"], "answer": 1, "explanation": "Ma túy thay đổi cấu trúc, chức năng não khiến người nghiện mất khả năng kiểm soát ý chí, rất khó tự dừng.", "id": "shoot-h-01"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Vì sao khi cai nghiện, người bệnh có thể bị 'hội chứng cai' nặng nề?", "options": ["Vì họ bị cảm cúm", "Vì họ đói", "Vì não đã lệ thuộc chất gây nghiện, thiếu chất gây rối loạn toàn thân", "Vì họ thiếu ngủ"], "answer": 2, "explanation": "Não đã lệ thuộc chất gây nghiện; khi thiếu chất, cơ thể bị rối loạn toàn thân gọi là hội chứng cai.", "id": "shoot-h-02"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Ảo giác và hoang tưởng do ma túy gây ra có thể dẫn tới hậu quả gì?", "options": ["Học tập tốt hơn", "Sáng tạo hơn", "Bình tĩnh hơn", "Hành vi nguy hiểm cho bản thân và người khác, thậm chí phạm tội mà không biết"], "answer": 3, "explanation": "Ảo giác, hoang tưởng khiến người dùng có hành vi nguy hiểm, phạm tội mà không ý thức được.", "id": "shoot-h-03"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Vì sao ma túy thế hệ mới khó phát hiện và khó kiểm soát hơn ma túy truyền thống?", "options": ["Vì giá quá cao", "Vì được ngụy trang thành bánh kẹo, đồ uống, tem, tinh dầu và biến đổi liên tục về thành phần", "Vì sản xuất ở nước ngoài", "Vì có màu sắc đẹp"], "answer": 1, "explanation": "Ma túy thế hệ mới được ngụy trang tinh vi và biến đổi thành phần liên tục nên rất khó phát hiện, kiểm soát.", "id": "shoot-h-04"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Phân tích mối liên hệ giữa nghiện ma túy và các vấn đề tâm thần.", "options": ["Ma túy chữa khỏi tâm thần", "Ma túy không liên quan tâm thần", "Ma túy gây rối loạn dẫn truyền thần kinh, làm tăng nguy cơ trầm cảm, lo âu, loạn thần", "Ma túy làm tâm thần ổn định"], "answer": 2, "explanation": "Ma túy gây rối loạn dẫn truyền thần kinh, làm tăng nguy cơ trầm cảm, lo âu và loạn thần.", "id": "shoot-h-05"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Vì sao người dùng ma túy bằng đường tiêm dễ nhiễm HIV và viêm gan?", "options": ["Vì tiêm làm chảy máu", "Vì thuốc có vi-rút sẵn", "Vì tiêm vào cơ", "Vì dùng chung bơm kim tiêm khiến vi-rút lây qua đường máu"], "answer": 3, "explanation": "Dùng chung bơm kim tiêm khiến vi-rút HIV, viêm gan lây truyền qua đường máu.", "id": "shoot-h-06"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Vì sao ma túy gây tổn hại lớn cho nền kinh tế - xã hội của một quốc gia?", "options": ["Vì ma túy tạo thu nhập hợp pháp", "Vì chi phí cai nghiện, điều trị, mất lao động và tội phạm tăng cao", "Vì ma túy giúp giảm chi tiêu", "Vì ma túy tăng sản xuất"], "answer": 1, "explanation": "Nghiện ma túy làm tăng chi phí cai nghiện, điều trị, mất sức lao động và gia tăng tội phạm.", "id": "shoot-h-07"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Theo quy định pháp luật, người dưới 18 tuổi sử dụng ma túy có bị xử lý không?", "options": ["Không, chưa đủ tuổi nên không sao", "Chỉ bị nhắc nhở", "Có, mọi lứa tuổi đều bị xử lý và có thể phải cai nghiện bắt buộc", "Chỉ phạt tiền nhẹ"], "answer": 2, "explanation": "Mọi lứa tuổi, kể cả dưới 18, đều bị xử lý khi sử dụng ma túy và có thể phải cai nghiện bắt buộc.", "id": "shoot-h-08"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Vì sao việc 'ngụy trang' ma túy thành đồ ăn, thức uống gây nguy hiểm cho học sinh?", "options": ["Vì học sinh dễ tin, dễ nhận quà, khó phân biệt nên dễ vô tình dùng và nghiện", "Vì đồ ăn ngon", "Vì học sinh thích ngọt", "Vì giá rẻ"], "answer": 0, "explanation": "Học sinh dễ tin, dễ nhận quà và khó phân biệt nên dễ vô tình sử dụng ma túy trá hình.", "id": "shoot-h-09"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Phân tích vì sao chỉ dùng 'thử' một lần ma túy mạnh cũng có thể tử vong?", "options": ["Vì ăn no", "Vì lạnh", "Vì mệt", "Vì liều nhỏ chất tổng hợp độc mạnh có thể gây sốc, ngộ độc cấp tính gây chết người"], "answer": 3, "explanation": "Chất ma túy tổng hợp độc mạnh, chỉ một liều nhỏ cũng có thể gây sốc, ngộ độc cấp tính và tử vong.", "id": "shoot-h-10"},
    {"stall": "shoot", "difficulty": "hard", "type": "short", "question": "Một người quen trong xóm rủ em tham gia 'chuyến đi chơi miễn phí' để đưa một túi đồ bí mật sang huyện khác với thù lao cao. Em xử lý thế nào?", "answer": "Em từ chối ngay vì đây có thể là vận chuyển ma túy, một hành vi phạm pháp nghiêm trọng; em không tham gia, rời đi an toàn và báo cho bố mẹ hoặc công an.", "sampleAnswer": "Em từ chối ngay vì đây có thể là vận chuyển ma túy, một hành vi phạm pháp nghiêm trọng; em không tham gia, rời đi an toàn và báo cho bố mẹ hoặc công an.", "keywords": ["từ chối ngay", "vận chuyển ma túy", "không tham gia", "báo cho bố mẹ"], "explanation": "Vận chuyển túi đồ bí mật với thù lao cao là chiêu lợi dụng vận chuyển ma túy, hành vi phạm pháp.", "id": "shoot-h-11"},
    {"stall": "shoot", "difficulty": "hard", "type": "short", "question": "Em tình cờ nghe nhóm bạn bàn nhau mua 'pod' chứa tinh dầu để 'bay' cho đã, trong đó có bạn thân của em. Em nên làm gì?", "answer": "Em khuyên bạn thân dừng lại, giải thích tác hại của pod có thể tẩm ma túy và việc bị cấm từ 1/1/2025; sau đó báo cho thầy cô và gia đình để cùng giúp đỡ bạn.", "sampleAnswer": "Em khuyên bạn thân dừng lại, giải thích tác hại của pod có thể tẩm ma túy và việc bị cấm từ 1/1/2025; sau đó báo cho thầy cô và gia đình để cùng giúp đỡ bạn.", "keywords": ["khuyên bạn", "dừng lại", "bị cấm", "báo cho thầy cô"], "explanation": "Pod tinh dầu có thể bị tẩm ma túy và đã bị Việt Nam cấm từ 1/1/2025; cần ngăn bạn và báo người lớn.", "id": "shoot-h-12"},
    {"stall": "shoot", "difficulty": "hard", "type": "short", "question": "Một bạn trong lớp tự dưng học hành sa sút, hay cáu gắt, xin tiền nhiều và có mùi lạ trên người. Em nghi bạn dùng chất gây nghiện, em nên làm gì?", "answer": "Em quan tâm hỏi han bạn một cách tế nhị, không kỳ thị; em báo cho thầy cô và phụ huynh bạn để bạn được giúp đỡ kịp thời, vì dấu hiệu này có thể do ma túy.", "sampleAnswer": "Em quan tâm hỏi han bạn một cách tế nhị, không kỳ thị; em báo cho thầy cô và phụ huynh bạn để bạn được giúp đỡ kịp thời, vì dấu hiệu này có thể do ma túy.", "keywords": ["hỏi han", "không kỳ thị", "báo cho thầy cô", "được giúp đỡ"], "explanation": "Các dấu hiệu sa sút, cáu gắt, xin tiền, mùi lạ có thể là biểu hiện sử dụng chất gây nghiện; cần giúp bạn kịp thời.", "id": "shoot-h-13"},
    {"stall": "shoot", "difficulty": "hard", "type": "short", "question": "Trong một buổi liên hoan, có người lạ liên tục mời em thử 'kẹo vui' và khen 'đẳng cấp'. Bị ép bởi đám đông, em phải làm sao để an toàn?", "answer": "Em kiên quyết từ chối, không thử bất kể áp lực; em tìm cách rời khỏi nơi đó, gọi cho bố mẹ đến đón và báo cho người lớn tin cậy về người đã mời.", "sampleAnswer": "Em kiên quyết từ chối, không thử bất kể áp lực; em tìm cách rời khỏi nơi đó, gọi cho bố mẹ đến đón và báo cho người lớn tin cậy về người đã mời.", "keywords": ["từ chối", "không thử", "rời khỏi", "báo cho người lớn"], "explanation": "'Kẹo vui' là ma túy trá hình; trước áp lực đám đông, cần kiên quyết từ chối, rời đi và báo người lớn.", "id": "shoot-h-14"},
    {"stall": "shoot", "difficulty": "hard", "type": "short", "question": "Bạn của em được một 'chú' trên mạng xã hội cho tiền và nhờ nhận - chuyển một bưu phẩm 'không cần biết nội dung'. Em khuyên bạn thế nào?", "answer": "Em cảnh báo bạn rằng đây rất có thể là chiêu lợi dụng vận chuyển ma túy; em khuyên bạn dừng ngay, trả lại tiền, không nhận hàng và báo cho công an cùng gia đình.", "sampleAnswer": "Em cảnh báo bạn rằng đây rất có thể là chiêu lợi dụng vận chuyển ma túy; em khuyên bạn dừng ngay, trả lại tiền, không nhận hàng và báo cho công an cùng gia đình.", "keywords": ["cảnh báo", "vận chuyển ma túy", "dừng ngay", "báo cho công an"], "explanation": "Kẻ xấu thường cho tiền để lợi dụng học sinh vận chuyển ma túy; cần dừng ngay và báo công an.", "id": "shoot-h-15"},
    {"stall": "shoot", "difficulty": "hard", "type": "short", "question": "Em bị một nhóm rủ rê 'thử cảm giác mạnh' bằng bóng cười và tem giấy, đồng thời dọa nếu không tham gia sẽ bị tẩy chay. Em xử lý thế nào?", "answer": "Em không sợ bị tẩy chay mà đặt an toàn lên trên, từ chối dứt khoát; em rời khỏi nhóm đó và báo ngay cho thầy cô, bố mẹ để được bảo vệ.", "sampleAnswer": "Em không sợ bị tẩy chay mà đặt an toàn lên trên, từ chối dứt khoát; em rời khỏi nhóm đó và báo ngay cho thầy cô, bố mẹ để được bảo vệ.", "keywords": ["không sợ", "từ chối dứt khoát", "rời khỏi", "báo ngay"], "explanation": "Lời đe dọa tẩy chay không đáng để đánh đổi sức khỏe; cần từ chối, rời đi và báo người lớn ngay.", "id": "shoot-h-16"},
    {"stall": "shoot", "difficulty": "hard", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "Ma túy làm tổn thương tế bào não, gây suy giảm trí nhớ và khả năng tập trung.", "answer": true}, {"text": "Dùng ma túy một lần thì không bao giờ bị nghiện.", "answer": false}, {"text": "Ma túy tổng hợp có thể gây sốc, ngộ độc cấp tính và tử vong.", "answer": true}, {"text": "Hệ thưởng dopamine bị lệch do ma túy khiến người dùng luôn thèm muốn chất gây nghiện.", "answer": true}], "explanation": "Ma túy hủy hoại não, gây nghiện và thèm muốn dai dẳng; có thể gây sốc, tử vong ngay từ lần đầu.", "id": "shoot-h-17"},
    {"stall": "shoot", "difficulty": "hard", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "Thuốc lá điện tử bị cấm ở Việt Nam từ ngày 1/1/2025.", "answer": true}, {"text": "Người dưới 18 tuổi tàng trữ ma túy sẽ không bị xử lý gì.", "answer": false}, {"text": "Nghiện ma túy làm tăng nguy cơ trầm cảm và loạn thần.", "answer": true}], "explanation": "Việt Nam cấm thuốc lá điện tử từ 1/1/2025; mọi lứa tuổi đều bị xử lý khi tàng trữ ma túy; nghiện ma túy làm tăng nguy cơ trầm cảm, loạn thần.", "id": "shoot-h-18"},
    {"stall": "shoot", "difficulty": "hard", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "'Nước vui' khi pha vào đồ uống khiến người uống mất kiểm soát và dễ bị lợi dụng.", "answer": true}, {"text": "Tem giấy (LSD) là chất vô hại được dùng để trang trí.", "answer": false}, {"text": "Ma túy gây hại cho cả sức khỏe, tinh thần, kinh tế và trật tự xã hội.", "answer": true}], "explanation": "'Nước vui' là ma túy trá hình; tem giấy là ma túy gây ảo giác; ma túy gây hại toàn diện cả sức khỏe, tinh thần, kinh tế và xã hội.", "id": "shoot-h-19"},
    {"stall": "shoot", "difficulty": "hard", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "Bóng cười hoàn toàn không gây nghiện và không hại thần kinh.", "answer": false}, {"text": "Vận chuyển thuê chất ma túy là hành vi phạm pháp, dù nói không biết bên trong.", "answer": true}, {"text": "Hít khói thuốc lá điện tử của người khác thì hoàn toàn vô hại.", "answer": false}], "explanation": "Bóng cười gây nghiện và hại thần kinh; vận chuyển ma túy là phạm pháp; hít khói thuốc lá điện tử của người khác cũng gây hại.", "id": "shoot-h-20"},
    {"stall": "shoot", "difficulty": "hard", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "Não của thanh thiếu niên đang phát triển nên bị ma túy tàn phá nặng hơn.", "answer": true}, {"text": "Cai nghiện chỉ cần uống thuốc vài ngày là khỏi hoàn toàn.", "answer": false}, {"text": "Sự lệ thuộc của não khiến người nghiện rất khó tự dừng nếu không được điều trị.", "answer": true}], "explanation": "Não thanh thiếu niên đang phát triển nên càng dễ tổn thương; cai nghiện cần điều trị lâu dài, không thể vài ngày là khỏi.", "id": "shoot-h-21"},
    {"stall": "shoot", "difficulty": "hard", "type": "match", "question": "Ghép mỗi chất gây nghiện với tác hại chính tương ứng.", "pairs": [{"left": "Thuốc lá điện tử tẩm chất", "right": "Gây nghiện nicotin và có thể chứa ma túy tổng hợp"}, {"left": "Nước vui", "right": "Gây ảo giác, loạn thần, mất kiểm soát hành vi"}, {"left": "Bóng cười (nitơ oxit)", "right": "Gây thiếu ô-xy não, ngất, tổn thương thần kinh"}], "explanation": "Các chất thế hệ mới đều gây nghiện và tổn thương não bộ, thần kinh.", "id": "shoot-h-22"},
    {"stall": "shoot", "difficulty": "hard", "type": "match", "question": "Ghép mỗi loại ma túy trá hình với cách nhận diện tương ứng.", "pairs": [{"left": "Kẹo vui", "right": "Bánh kẹo màu sắc lạ do người lạ cho"}, {"left": "Tem giấy (LSD)", "right": "Miếng giấy nhỏ hình thù lạ"}, {"left": "Nước vui", "right": "Đồ uống pha sẵn không rõ nguồn gốc"}, {"left": "Tinh dầu pod", "right": "Chai tinh dầu trôi nổi, không nhãn mác"}], "explanation": "Ma túy trá hình thường được ngụy trang thành kẹo, tem giấy, đồ uống, tinh dầu trôi nổi; cần cảnh giác cao.", "id": "shoot-h-23"},
    {"stall": "shoot", "difficulty": "hard", "type": "match", "question": "Ghép mỗi hành vi trái phép với mức xử lý theo pháp luật tương ứng.", "pairs": [{"left": "Sử dụng trái phép chất ma túy", "right": "Bị xử lý và phải cai nghiện"}, {"left": "Tàng trữ trái phép chất ma túy", "right": "Bị nghiêm cấm và xử lý theo pháp luật"}, {"left": "Mua bán trái phép chất ma túy", "right": "Bị xử lý nghiêm khắc, có thể bị truy cứu hình sự"}], "explanation": "Luật Phòng, chống ma túy 2021 nghiêm cấm và quy định xử lý mọi hành vi sử dụng, tàng trữ, mua bán ma túy.", "id": "shoot-h-24"},
    {"stall": "shoot", "difficulty": "hard", "type": "match", "question": "Ghép mỗi cơ chế tác động với hậu quả tương ứng.", "pairs": [{"left": "Giải phóng dopamine quá mức", "right": "Khoái cảm giả tạo rồi lệ thuộc, nghiện"}, {"left": "Thiếu ô-xy não do bóng cười", "right": "Ngất, tổn thương thần kinh"}, {"left": "Rối loạn dẫn truyền thần kinh", "right": "Loạn thần, trầm cảm, suy giảm trí nhớ"}, {"left": "Kích thích quá mức tim mạch", "right": "Rối loạn nhịp tim, đột quỵ"}], "explanation": "Mỗi cơ chế tác động của ma túy dẫn tới những hậu quả khác nhau trên não, thần kinh và tim mạch.", "id": "shoot-h-25"},
    {"stall": "shoot", "difficulty": "hard", "type": "match", "question": "Ghép mỗi tình huống nguy cơ với cách phòng tránh phù hợp.", "pairs": [{"left": "Bị rủ thử 'kẹo lạ'", "right": "Không nhận, không ăn và báo người lớn"}, {"left": "Bị dụ vận chuyển hàng bí mật", "right": "Từ chối và báo công an"}, {"left": "Bị ép dùng bóng cười", "right": "Kiên quyết từ chối và rời khỏi"}], "explanation": "Trước các tình huống nguy cơ, học sinh cần từ chối, tránh xa và báo người lớn, cơ quan chức năng.", "id": "shoot-h-26"},
    {"stall": "shoot", "difficulty": "hard", "type": "match", "question": "Ghép mỗi chất với đặc điểm nhóm ma túy thế hệ mới tương ứng.", "pairs": [{"left": "Cỏ Mỹ", "right": "Thảo mộc tẩm chất gây ảo giác"}, {"left": "Shisha", "right": "Hút qua bình nước, chứa nicotin và tạp chất"}, {"left": "Tem giấy", "right": "Ma túy tổng hợp gây ảo giác mạnh"}], "explanation": "Cỏ Mỹ, shisha, tem giấy là những dạng ma túy thế hệ mới, đều gây nghiện và tổn hại sức khỏe.", "id": "shoot-h-27"},
    {"stall": "shoot", "difficulty": "hard", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Ma túy làm tế bào ___ bị hủy hoại, gây suy giảm ___ và khả năng tập trung.", "blanks": ["não", "trí nhớ"], "bank": ["não", "trí nhớ", "xương", "chiều cao"], "explanation": "Ma túy hủy hoại tế bào não, gây suy giảm trí nhớ và khả năng tập trung.", "id": "shoot-h-28"},
    {"stall": "shoot", "difficulty": "hard", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Hít bóng cười gây thiếu ___ não, có thể dẫn đến ___ và tổn thương thần kinh.", "blanks": ["ô-xy", "ngất"], "bank": ["ô-xy", "ngất", "canxi", "buồn ngủ"], "explanation": "Hít bóng cười gây thiếu ô-xy não, có thể dẫn đến ngất và tổn thương thần kinh.", "id": "shoot-h-29"},
    {"stall": "shoot", "difficulty": "hard", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Từ ngày ___, Việt Nam quyết định cấm thuốc lá điện tử và thuốc lá nung nóng trên toàn quốc.", "blanks": ["1/1/2025"], "bank": ["1/1/2025", "1/1/2020", "1/1/2015", "1/1/2010"], "explanation": "Từ ngày 1/1/2025, Việt Nam cấm thuốc lá điện tử và thuốc lá nung nóng trên toàn quốc.", "id": "shoot-h-30"},
    {"stall": "shoot", "difficulty": "hard", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Theo Luật Phòng, chống ma túy 2021, hành vi ___ , tàng trữ, mua bán, vận chuyển trái phép chất ma túy đều bị ___.", "blanks": ["sử dụng", "nghiêm cấm"], "bank": ["sử dụng", "nghiêm cấm", "khuyến khích", "cho phép"], "explanation": "Luật Phòng, chống ma túy 2021 nghiêm cấm mọi hành vi sử dụng, tàng trữ, mua bán, vận chuyển trái phép chất ma túy.", "id": "shoot-h-31"},
    {"stall": "shoot", "difficulty": "hard", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Ma túy tác động lên hệ ___ của não, làm giải phóng quá nhiều dopamine gây khoái cảm ___ và dẫn đến nghiện.", "blanks": ["thưởng", "giả tạo"], "bank": ["thưởng", "giả tạo", "tiêu hóa", "chân thật"], "explanation": "Ma túy tác động lên hệ thưởng của não, gây khoái cảm giả tạo và dẫn đến nghiện.", "id": "shoot-h-32"},
    {"stall": "shoot", "difficulty": "hard", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Do ma túy gây ___ thần và mất kiểm soát hành vi, người nghiện dễ gây nguy hiểm cho ___ và xã hội.", "blanks": ["loạn", "bản thân"], "bank": ["loạn", "bản thân", "minh mẫn", "vui vẻ"], "explanation": "Ma túy gây loạn thần và mất kiểm soát hành vi, khiến người nghiện gây nguy hiểm cho bản thân và xã hội.", "id": "shoot-h-33"},
  ];

  // ===== Quầy Đua Ngựa: horse =====
  var horse = [
    // ----- DỄ: 34 câu -----
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Vì sao không nên thử ma túy dù chỉ một lần?", "options": ["Vì chỉ cần thử một lần cũng có thể gây nghiện và hủy hoại sức khỏe, tương lai", "Vì thử một lần sẽ được bạn bè yêu quý", "Vì thử một lần không ảnh hưởng gì", "Vì thử một lần giúp học giỏi hơn"], "answer": 0, "explanation": "Chỉ một lần thử cũng có thể gây nghiện và hủy hoại sức khỏe, học tập, tương lai của em.", "id": "horse-e-01"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Khi có người rủ em dùng thử chất lạ, việc đầu tiên em nên làm là gì?", "options": ["Thử xem cảm giác thế nào", "Giữ lại một ít để mang về", "Im lặng coi như không biết", "Nói không dứt khoát và rời khỏi đó ngay"], "answer": 3, "explanation": "Phải nói không dứt khoát và rời khỏi nơi nguy hiểm ngay, không thử dù chỉ một lần.", "id": "horse-e-02"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Câu nói nào thể hiện kỹ năng từ chối rõ ràng?", "options": ["Để mình suy nghĩ đã nhé", "Chắc không sao đâu, thử tí thôi", "Không, mình không dùng đâu, bạn đừng rủ mình nữa", "Thôi tùy bạn"], "answer": 2, "explanation": "Câu từ chối rõ ràng nêu thẳng không dùng và đề nghị bạn ngừng rủ rê.", "id": "horse-e-03"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Luật Phòng, chống ma túy nghiêm cấm hành vi nào sau đây?", "options": ["Tuyên truyền phòng chống ma túy", "Mua bán, tàng trữ, vận chuyển ma túy", "Học tập về tác hại ma túy", "Giúp người cai nghiện"], "answer": 1, "explanation": "Luật Phòng, chống ma túy nghiêm cấm mua bán, tàng trữ, vận chuyển và sử dụng trái phép chất ma túy.", "id": "horse-e-04"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Nếu bạn thân rủ em hút thuốc lá điện tử, em nên làm gì?", "options": ["Hút thử một hơi cho biết", "Hút cùng bạn cho vui", "Từ chối và khuyên bạn không nên hút", "Mua tặng bạn một cái"], "answer": 2, "explanation": "Em nên từ chối và khuyên bạn không hút, vì thuốc lá điện tử có hại và bị pháp luật cấm.", "id": "horse-e-05"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Ai nên là người em tin cậy để báo khi bị rủ rê dùng ma túy?", "options": ["Bố mẹ, thầy cô giáo", "Người lạ trên mạng", "Bạn mới quen ở quán game", "Người bán hàng"], "answer": 0, "explanation": "Bố mẹ và thầy cô là người lớn tin cậy, có thể giúp em xử lý khi bị rủ rê.", "id": "horse-e-06"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Người từ đủ bao nhiêu tuổi phải chịu trách nhiệm hình sự về mọi tội phạm?", "options": ["Đủ 14 tuổi", "Đủ 16 tuổi", "Đủ 18 tuổi", "Đủ 20 tuổi"], "answer": 1, "explanation": "Theo pháp luật Việt Nam, người từ đủ 16 tuổi phải chịu trách nhiệm hình sự về mọi tội phạm.", "id": "horse-e-07"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Khi bị bạn bè chê là nhát nếu không thử chất lạ, em nên làm gì?", "options": ["Thử để chứng minh mình không nhát", "Thử một lần cho bạn vừa lòng", "Đánh nhau với bạn", "Giữ vững lập trường, không thử dù bị chê"], "answer": 3, "explanation": "Cần giữ vững lập trường, không thử dù bị chê; tính mạng và sức khỏe quan trọng hơn lời chê.", "id": "horse-e-08"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Hành vi bịa đặt, xúc phạm người nhiễm HIV là:", "options": ["Chuyện bình thường", "Cách phòng tránh HIV", "Hành vi vi phạm pháp luật", "Được pháp luật cho phép"], "answer": 2, "explanation": "Bịa đặt, xúc phạm, kỳ thị người nhiễm HIV là hành vi vi phạm pháp luật.", "id": "horse-e-09"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Quốc hội quyết định cấm thuốc lá điện tử và thuốc lá nung nóng từ ngày nào?", "options": ["1/1/2023", "1/1/2024", "1/1/2025", "1/1/2026"], "answer": 2, "explanation": "Từ ngày 1/1/2025, thuốc lá điện tử và thuốc lá nung nóng bị cấm theo quyết định của Quốc hội.", "id": "horse-e-10"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Khi phát hiện bạn mình bị lôi kéo dùng ma túy, em nên làm gì?", "options": ["Im lặng không nói với ai", "Báo ngay cho thầy cô hoặc bố mẹ bạn", "Cùng bạn dùng thử", "Kể cho cả trường biết để bạn xấu hổ"], "answer": 1, "explanation": "Báo ngay cho người lớn tin cậy là cách giúp bạn kịp thời và đúng đắn.", "id": "horse-e-11"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Từ chối ma túy đúng cách là:", "options": ["Nói rõ không và kiên quyết không thử", "Im lặng bỏ đi không nói gì", "Nhận lời rồi không dùng", "Cười trừ cho qua"], "answer": 0, "explanation": "Từ chối đúng cách là nói rõ không và kiên quyết không thử.", "id": "horse-e-12"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Ma túy gây hại như thế nào đối với học sinh?", "options": ["Chỉ ảnh hưởng người lớn", "Hủy hoại sức khỏe, học tập và tương lai", "Giúp học tập tốt hơn", "Không ảnh hưởng gì"], "answer": 1, "explanation": "Ma túy hủy hoại sức khỏe, kết quả học tập và tương lai của học sinh.", "id": "horse-e-13"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Khi đi chơi, em nên làm gì để giảm nguy cơ bị rủ rê?", "options": ["Đi một mình cho tự do", "Nhận đồ uống từ người lạ", "Đi cùng bạn tin cậy", "Đến nơi lạ một mình"], "answer": 2, "explanation": "Đi cùng bạn tin cậy giúp giảm nguy cơ bị cô lập và bị rủ rê, ép buộc.", "id": "horse-e-14"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Nếu có người lạ cho em kẹo hoặc nước uống lạ, em nên:", "options": ["Ăn thử ngay", "Nhận rồi mang về", "Chia cho bạn", "Không nhận và cảnh giác"], "answer": 3, "explanation": "Không nhận và cảnh giác vì có thể là chất gây nghiện trá hình.", "id": "horse-e-15"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Theo quy định, người từ đủ 14 đến dưới 16 tuổi phải chịu trách nhiệm hình sự về:", "options": ["Mọi tội phạm", "Tội rất nghiêm trọng và đặc biệt nghiêm trọng", "Không phải chịu trách nhiệm", "Chỉ tội trộm cắp"], "answer": 1, "explanation": "Người từ đủ 14 đến dưới 16 tuổi phải chịu trách nhiệm hình sự về tội rất nghiêm trọng và đặc biệt nghiêm trọng.", "id": "horse-e-16"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Hành vi môi giới ma túy là:", "options": ["Giới thiệu người mua, người bán ma túy", "Giúp bạn cai nghiện", "Tuyên truyền phòng chống", "Báo công an"], "answer": 0, "explanation": "Môi giới ma túy là giới thiệu người mua, người bán ma túy và đây là hành vi bị pháp luật nghiêm cấm.", "id": "horse-e-17"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Cách giữ giới hạn với bạn xấu là:", "options": ["Kết thân và làm theo bạn", "Rủ thêm bạn cùng chơi", "Không tham gia việc làm sai, hạn chế gần gũi", "Che giấu việc xấu của bạn"], "answer": 2, "explanation": "Không tham gia việc làm sai và hạn chế gần gũi giúp em giữ giới hạn với bạn xấu.", "id": "horse-e-18"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Khi bị người khác ép dùng ma túy, em nên:", "options": ["Làm theo để được yên", "Tìm cách rời khỏi nơi nguy hiểm, kêu cứu", "Nhận và cất đi", "Đứng lại cãi nhau"], "answer": 1, "explanation": "Cần tìm cách rời khỏi nơi nguy hiểm và kêu cứu để bảo đảm an toàn.", "id": "horse-e-19"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Người dưới 18 tuổi dùng ma túy:", "options": ["Không bị xử lý gì", "Được miễn trách nhiệm", "Chỉ bị nhắc nhở", "Vẫn bị xử lý và có thể phải cai nghiện"], "answer": 3, "explanation": "Người dưới 18 tuổi dùng ma túy vẫn bị xử lý và có thể phải đi cai nghiện.", "id": "horse-e-20"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Nói không với ma túy là:", "options": ["Kỹ năng từ chối cần thiết", "Việc làm không cần thiết", "Biểu hiện nhút nhát", "Cách làm mất lòng bạn"], "answer": 0, "explanation": "Nói không với ma túy là kỹ năng từ chối cần thiết để bảo vệ bản thân.", "id": "horse-e-21"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Nếu bạn gửi tin nhắn rủ em dùng thử chất lạ, em nên:", "options": ["Trả lời đồng ý", "Không đồng ý, lưu lại tin nhắn và báo người lớn", "Xóa tin nhắn đi", "Rủ thêm bạn khác"], "answer": 1, "explanation": "Không đồng ý, lưu lại tin nhắn làm bằng chứng và báo người lớn tin cậy.", "id": "horse-e-22"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Vì sao phải báo ngay cho công an hoặc người lớn khi biết nơi bán ma túy?", "options": ["Để được thưởng", "Để khoe với bạn bè", "Để góp phần ngăn chặn tội phạm, bảo vệ cộng đồng", "Để tự mình mua"], "answer": 2, "explanation": "Báo công an giúp ngăn chặn tội phạm và bảo vệ cộng đồng khỏi tác hại của ma túy.", "id": "horse-e-23"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Điều gì KHÔNG phải là kỹ năng từ chối?", "options": ["Nói không rõ ràng", "Rời khỏi nơi nguy hiểm", "Báo người lớn tin cậy", "Cúi đầu làm theo bạn"], "answer": 3, "explanation": "Cúi đầu làm theo bạn là làm mất đi kỹ năng từ chối, không phải kỹ năng từ chối.", "id": "horse-e-24"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Em hiểu thế nào là nước vui, kẹo vui?", "options": ["Đồ uống, bánh kẹo bổ dưỡng", "Tên gọi trá hình của các chất gây nghiện nguy hiểm", "Trò chơi giải trí", "Món ăn đặc sản"], "answer": 1, "explanation": "Nước vui, kẹo vui là tên gọi trá hình của các chất gây nghiện nguy hiểm.", "id": "horse-e-25"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Khi ở nơi có người sử dụng ma túy, em nên:", "options": ["Nhanh chóng rời khỏi đó và báo người lớn", "Ở lại xem cho biết", "Tham gia cho vui", "Quay video phát tán"], "answer": 0, "explanation": "Nhanh chóng rời khỏi đó và báo người lớn để tránh bị lôi kéo và bảo đảm an toàn.", "id": "horse-e-26"},
    {"stall": "horse", "difficulty": "easy", "type": "short", "question": "Một bạn trong lớp rủ em hút thử thuốc lá điện tử ở góc sân sau giờ học. Nếu là em, em sẽ làm gì?", "answer": "Em từ chối dứt khoát và nói rõ mình không hút, không thử dù bạn rủ; em nhắc bạn thuốc lá điện tử bị pháp luật cấm và có hại, rồi rời khỏi đó và báo cho thầy cô để nhờ giúp đỡ.", "sampleAnswer": "Em từ chối dứt khoát và nói rõ mình không hút, không thử dù bạn rủ; em nhắc bạn thuốc lá điện tử bị pháp luật cấm và có hại, rồi rời khỏi đó và báo cho thầy cô để nhờ giúp đỡ.", "keywords": ["từ chối", "không hút", "thuốc lá điện tử", "báo cho thầy cô"], "explanation": "Từ chối dứt khoát, không thử và báo thầy cô là cách xử lý an toàn khi bị rủ hút thuốc lá điện tử.", "id": "horse-e-27"},
    {"stall": "horse", "difficulty": "easy", "type": "short", "question": "Trên đường đi học về, một người lạ đưa cho em một viên kẹo và nói là kẹo thơm ngon. Nếu là em, em sẽ xử lý thế nào?", "answer": "Em không nhận kẹo của người lạ, cảnh giác vì đây có thể là kẹo vui chứa chất gây nghiện; em từ chối và đi nhanh về nhà, rồi báo cho bố mẹ biết sự việc.", "sampleAnswer": "Em không nhận kẹo của người lạ, cảnh giác vì đây có thể là kẹo vui chứa chất gây nghiện; em từ chối và đi nhanh về nhà, rồi báo cho bố mẹ biết sự việc.", "keywords": ["không nhận", "cảnh giác", "báo cho bố mẹ"], "explanation": "Không nhận đồ của người lạ, cảnh giác và báo bố mẹ là cách xử lý an toàn.", "id": "horse-e-28"},
    {"stall": "horse", "difficulty": "easy", "type": "short", "question": "Một nhóm bạn mới quen rủ em đến chỗ vắng để thử cho biết. Nếu là em, em sẽ làm gì?", "answer": "Em từ chối và không đi theo nhóm bạn đến chỗ vắng; em ở lại nơi đông người an toàn, rời đi và báo cho bố mẹ hoặc thầy cô để được giúp đỡ.", "sampleAnswer": "Em từ chối và không đi theo nhóm bạn đến chỗ vắng; em ở lại nơi đông người an toàn, rời đi và báo cho bố mẹ hoặc thầy cô để được giúp đỡ.", "keywords": ["từ chối", "không đi theo", "an toàn", "báo cho bố mẹ"], "explanation": "Không đi theo nhóm bạn đến chỗ vắng và báo người lớn tin cậy giúp em tránh nguy hiểm.", "id": "horse-e-29"},
    {"stall": "horse", "difficulty": "easy", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "Khi có người rủ dùng ma túy, em có thể nói không và rời khỏi đó.", "answer": true}, {"text": "Thử ma túy một lần thì không bao giờ bị nghiện.", "answer": false}, {"text": "Báo cho bố mẹ hoặc thầy cô khi bị rủ rê là việc nên làm.", "answer": true}], "explanation": "Nói không và rời đi là đúng; thử một lần vẫn có thể nghiện nên câu đó sai; báo người lớn là việc nên làm.", "id": "horse-e-30"},
    {"stall": "horse", "difficulty": "easy", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "Thuốc lá điện tử được phép bán cho học sinh.", "answer": false}, {"text": "Luật Phòng, chống ma túy nghiêm cấm vận chuyển ma túy.", "answer": true}, {"text": "Người dưới 18 tuổi dùng ma túy không bị xử lý gì.", "answer": false}], "explanation": "Thuốc lá điện tử bị cấm; vận chuyển ma túy bị nghiêm cấm; người dưới 18 tuổi dùng ma túy vẫn bị xử lý.", "id": "horse-e-31"},
    {"stall": "horse", "difficulty": "easy", "type": "match", "question": "Ghép mỗi tình huống với cách ứng xử phù hợp.", "pairs": [{"left": "Bạn rủ em hút thuốc lá điện tử", "right": "Từ chối và khuyên bạn không nên hút"}, {"left": "Người lạ mời nước uống lạ", "right": "Không nhận và cảnh giác"}, {"left": "Bạn bị lôi kéo dùng ma túy", "right": "Báo ngay cho thầy cô, bố mẹ"}], "explanation": "Mỗi tình huống cần cách ứng xử an toàn: từ chối, cảnh giác, báo người lớn tin cậy.", "id": "horse-e-32"},
    {"stall": "horse", "difficulty": "easy", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Khi bị rủ rê dùng ma túy, em cần nói ___ với ma túy và ___ khỏi nơi nguy hiểm.", "blanks": ["không", "rời"], "bank": ["không", "rời", "có", "ở lại", "thử"], "explanation": "Hai bước an toàn: nói không với ma túy và rời khỏi nơi nguy hiểm.", "id": "horse-e-33"},
    {"stall": "horse", "difficulty": "easy", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Thuốc lá điện tử và thuốc lá nung nóng bị ___ từ ngày 1/1/2025; em cần ___ đối với các chất lạ.", "blanks": ["cấm", "cảnh giác"], "bank": ["cấm", "cảnh giác", "cho phép", "thử", "ủng hộ"], "explanation": "Thuốc lá điện tử bị cấm từ 1/1/2025 và em cần cảnh giác với các chất lạ.", "id": "horse-e-34"},
    // ----- TRUNG BÌNH: 33 câu -----
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Vì sao nên đi cùng bạn tin cậy khi dự tiệc hoặc đến nơi lạ?", "options": ["Vì có bạn cùng sẽ giảm nguy cơ bị cô lập, bị rủ rê hoặc bị ép dùng chất lạ", "Vì đi cùng thì được uống nhiều hơn", "Vì đi cùng sẽ không bao giờ gặp nguy hiểm", "Vì đi cùng để được chụp ảnh đẹp"], "answer": 0, "explanation": "Đi cùng bạn tin cậy giúp em không bị cô lập và có người hỗ trợ khi bị rủ rê, ép buộc.", "id": "horse-m-01"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Khi một người bạn liên tục ép em thử chất lạ, cách ứng xử nào phù hợp nhất?", "options": ["Thử một lần cho bạn thôi ép", "Từ chối dứt khoát, rời đi và báo người lớn tin cậy", "Đồng ý nhưng không dùng", "Mắng lại và gây gổ"], "answer": 1, "explanation": "Từ chối dứt khoát, rời đi và báo người lớn tin cậy là cách ứng xử an toàn nhất.", "id": "horse-m-02"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Vì sao cần lưu lại bằng chứng khi bị rủ rê qua mạng?", "options": ["Để đăng lên mạng cho vui", "Để đe dọa người gửi", "Để làm bằng chứng báo cho người lớn và cơ quan chức năng", "Để chia sẻ cho nhiều người"], "answer": 2, "explanation": "Lưu bằng chứng giúp báo cho người lớn và cơ quan chức năng xử lý kịp thời.", "id": "horse-m-03"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Hành vi nào của người khác bị pháp luật nghiêm cấm liên quan ma túy?", "options": ["Khuyên bạn không dùng ma túy", "Học về tác hại ma túy", "Tham gia cai nghiện", "Tổ chức sử dụng trái phép chất ma túy"], "answer": 3, "explanation": "Tổ chức sử dụng trái phép chất ma túy là hành vi bị pháp luật nghiêm cấm.", "id": "horse-m-04"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Sử dụng ma túy trái phép bị pháp luật xử lý như thế nào?", "options": ["Không xử lý", "Bị xử lý hành chính hoặc hình sự tùy mức độ", "Chỉ bị phạt tiền nhỏ", "Được phép nếu trên 18 tuổi"], "answer": 1, "explanation": "Sử dụng ma túy trái phép bị xử lý hành chính hoặc hình sự tùy theo mức độ vi phạm.", "id": "horse-m-05"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Người từ đủ 14 đến dưới 16 tuổi phải chịu trách nhiệm hình sự về nhóm tội nào?", "options": ["Tội ít nghiêm trọng", "Chỉ tội giao thông", "Tội rất nghiêm trọng và đặc biệt nghiêm trọng", "Không phải chịu"], "answer": 2, "explanation": "Người từ đủ 14 đến dưới 16 tuổi phải chịu trách nhiệm hình sự về tội rất nghiêm trọng và đặc biệt nghiêm trọng.", "id": "horse-m-06"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Nếu bị bạn bè quay video ép dùng chất lạ, em nên làm gì?", "options": ["Làm theo để không bị phát tán", "Đứng lại giằng co", "Tự xử lý một mình", "Ưu tiên an toàn, tìm cách rời đi, báo công an và người lớn"], "answer": 3, "explanation": "Ưu tiên an toàn, rời đi và báo công an, người lớn là cách xử lý đúng.", "id": "horse-m-07"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Vì sao không nên nhận tiền để vận chuyển hàng giúp người khác mà không rõ nội dung?", "options": ["Vì có thể bị lợi dụng vận chuyển ma túy và vi phạm pháp luật", "Vì tiền công thấp", "Vì mất thời gian học", "Vì hàng nặng"], "answer": 0, "explanation": "Có thể bị lợi dụng vận chuyển ma túy và vi phạm pháp luật dù không biết nội dung hàng.", "id": "horse-m-08"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Cách nào giúp em giữ giới hạn với bạn xấu rủ rê?", "options": ["Làm theo để giữ bạn", "Không tham gia việc sai và hạn chế gần gũi", "Che giấu hành vi của bạn", "Tham gia rồi bỏ giữa chừng"], "answer": 1, "explanation": "Không tham gia việc sai và hạn chế gần gũi giúp em giữ giới hạn với bạn xấu.", "id": "horse-m-09"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Khi phát hiện bạn bị lôi kéo dùng ma túy, hành động đúng là:", "options": ["Im lặng giữ bí mật", "Tự cho bạn uống thuốc", "Báo cho người lớn tin cậy để giúp bạn", "Đăng lên mạng xã hội"], "answer": 2, "explanation": "Báo cho người lớn tin cậy là cách giúp bạn đúng đắn và kịp thời.", "id": "horse-m-10"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "HIV không lây truyền qua đường nào?", "options": ["Qua tiếp xúc thông thường như ôm, bắt tay, dùng chung bát đũa", "Qua đường máu", "Qua đường tình dục", "Từ mẹ sang con"], "answer": 0, "explanation": "HIV không lây qua tiếp xúc thông thường như ôm, bắt tay, dùng chung bát đũa.", "id": "horse-m-11"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Hành vi kỳ thị, xa lánh học sinh nhiễm HIV là:", "options": ["Đúng vì sợ lây", "Cách phòng bệnh tốt", "Việc bình thường", "Sai và vi phạm pháp luật"], "answer": 3, "explanation": "Kỳ thị, xa lánh người nhiễm HIV là sai và vi phạm pháp luật.", "id": "horse-m-12"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Vì sao cần nói không dứt khoát khi bị rủ dùng ma túy?", "options": ["Để tỏ ra khác biệt", "Để bảo vệ bản thân và thể hiện rõ lập trường", "Để được bạn khen", "Để chứng tỏ mình giàu"], "answer": 1, "explanation": "Nói không dứt khoát giúp bảo vệ bản thân và thể hiện rõ lập trường.", "id": "horse-m-13"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Nếu bị đe dọa ép dùng ma túy, việc ưu tiên là gì?", "options": ["Giữ tiền", "Chống trả bằng bạo lực", "Bảo đảm an toàn tính mạng và nhanh chóng rời đi, gọi trợ giúp", "Nhận chất lạ mang về"], "answer": 2, "explanation": "Ưu tiên bảo đảm an toàn, rời đi và gọi trợ giúp.", "id": "horse-m-14"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Việc mua bán ma túy bị xử lý thế nào theo pháp luật?", "options": ["Chỉ nhắc nhở", "Được phép nếu không bị phát hiện", "Chỉ bị phạt hành chính", "Bị truy cứu trách nhiệm hình sự với hình phạt nghiêm khắc"], "answer": 3, "explanation": "Mua bán ma túy bị truy cứu trách nhiệm hình sự với hình phạt nghiêm khắc.", "id": "horse-m-15"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Cách xử lý khi nhận được tin nhắn rủ rê dùng thử chất lạ từ người lạ:", "options": ["Không trả lời, lưu bằng chứng và báo người lớn", "Trả lời để tìm hiểu", "Gửi tiếp cho bạn bè", "Hẹn gặp để gặp mặt"], "answer": 0, "explanation": "Không trả lời, lưu bằng chứng và báo người lớn là cách xử lý an toàn.", "id": "horse-m-16"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Vì sao thuốc lá điện tử nguy hiểm với học sinh?", "options": ["Vì mùi thơm dễ chịu", "Vì có thể chứa chất gây nghiện và bị pháp luật cấm", "Vì rẻ tiền", "Vì đẹp mắt"], "answer": 1, "explanation": "Thuốc lá điện tử có thể chứa chất gây nghiện và đã bị pháp luật cấm.", "id": "horse-m-17"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Thái độ đúng của em trước lời rủ rê của người quen dùng ma túy:", "options": ["Nể mặt nên thử", "Im lặng coi như đồng ý", "Từ chối rõ ràng, không thử dù bị chê", "Hứa lần sau sẽ thử"], "answer": 2, "explanation": "Từ chối rõ ràng và không thử dù bị chê là thái độ đúng đắn.", "id": "horse-m-18"},
    {"stall": "horse", "difficulty": "medium", "type": "short", "question": "Trong một buổi sinh nhật, một người anh họ đưa cho em một lon nước và nói uống đi, ngon lắm, giúp vui hơn. Em cảm thấy nghi ngờ. Nếu là em, em sẽ làm gì?", "answer": "Em không uống mà từ chối khéo, cảnh giác vì có thể là nước vui chứa chất gây nghiện; em giữ lại lon nước làm bằng chứng và báo ngay cho bố mẹ để nhờ can thiệp.", "sampleAnswer": "Em không uống mà từ chối khéo, cảnh giác vì có thể là nước vui chứa chất gây nghiện; em giữ lại lon nước làm bằng chứng và báo ngay cho bố mẹ để nhờ can thiệp.", "keywords": ["từ chối", "cảnh giác", "báo ngay cho bố mẹ"], "explanation": "Không uống, cảnh giác và báo bố mẹ là cách xử lý an toàn trước đồ uống lạ.", "id": "horse-m-19"},
    {"stall": "horse", "difficulty": "medium", "type": "short", "question": "Một bạn cùng lớp bị nhóm bạn xấu rủ dùng thử ma túy và tỏ ra sợ hãi nhờ em giúp. Nếu là em, em sẽ xử lý thế nào?", "answer": "Em khuyên và động viên bạn từ chối dứt khoát, không thử dù bị chê; em cùng bạn rời khỏi nhóm đó và báo ngay cho thầy cô, bố mẹ để được giúp đỡ.", "sampleAnswer": "Em khuyên và động viên bạn từ chối dứt khoát, không thử dù bị chê; em cùng bạn rời khỏi nhóm đó và báo ngay cho thầy cô, bố mẹ để được giúp đỡ.", "keywords": ["từ chối", "rời khỏi", "báo ngay cho thầy cô"], "explanation": "Giúp bạn từ chối, rời khỏi nhóm xấu và báo người lớn là cách hỗ trợ bạn đúng.", "id": "horse-m-20"},
    {"stall": "horse", "difficulty": "medium", "type": "short", "question": "Em nhận được tin nhắn từ người lạ trên mạng rủ chơi thử một loại kẹo giúp học giỏi. Nếu là em, em sẽ làm gì?", "answer": "Em không trả lời tin nhắn và tuyệt đối không thử; em lưu lại tin nhắn làm bằng chứng, chặn người lạ và báo cho bố mẹ hoặc thầy cô.", "sampleAnswer": "Em không trả lời tin nhắn và tuyệt đối không thử; em lưu lại tin nhắn làm bằng chứng, chặn người lạ và báo cho bố mẹ hoặc thầy cô.", "keywords": ["không trả lời", "không thử", "lưu lại", "báo cho bố mẹ"], "explanation": "Không trả lời, lưu bằng chứng, chặn và báo người lớn là cách xử lý tin nhắn rủ rê an toàn.", "id": "horse-m-21"},
    {"stall": "horse", "difficulty": "medium", "type": "short", "question": "Một người quen nhờ em giữ hộ một chiếc túi và dặn đừng mở, đừng nói với ai, sẽ trả tiền. Nếu là em, em sẽ làm gì?", "answer": "Em từ chối giữ túi và không nhận tiền; đây là dấu hiệu đáng ngờ có thể liên quan ma túy, em cảnh giác, rời khỏi đó và báo cho bố mẹ hoặc công an.", "sampleAnswer": "Em từ chối giữ túi và không nhận tiền; đây là dấu hiệu đáng ngờ có thể liên quan ma túy, em cảnh giác, rời khỏi đó và báo cho bố mẹ hoặc công an.", "keywords": ["từ chối", "không nhận", "cảnh giác", "báo cho bố mẹ"], "explanation": "Từ chối giữ túi lạ, cảnh giác và báo người lớn giúp em tránh bị lợi dụng.", "id": "horse-m-22"},
    {"stall": "horse", "difficulty": "medium", "type": "short", "question": "Trên đường đi học, một nhóm thanh niên chặn em lại và ép em thử một loại thuốc. Nếu là em, em sẽ làm gì?", "answer": "Em ưu tiên bảo đảm an toàn, tìm cách rời khỏi nơi nguy hiểm và hô hoán để người xung quanh giúp; em không thử, sau đó báo ngay cho công an và bố mẹ.", "sampleAnswer": "Em ưu tiên bảo đảm an toàn, tìm cách rời khỏi nơi nguy hiểm và hô hoán để người xung quanh giúp; em không thử, sau đó báo ngay cho công an và bố mẹ.", "keywords": ["an toàn", "rời khỏi", "không thử", "báo ngay cho công an"], "explanation": "Ưu tiên an toàn, không thử và báo công an là cách xử lý tình huống bị ép buộc.", "id": "horse-m-23"},
    {"stall": "horse", "difficulty": "medium", "type": "short", "question": "Bạn thân của em khoe vừa thử một loại chất lạ và rủ em làm theo. Nếu là em, em sẽ làm gì?", "answer": "Em từ chối dứt khoát và khuyên bạn dừng lại, giải thích tác hại của ma túy; em khuyên bạn đi khám và báo cho thầy cô, bố mẹ để cùng giúp bạn.", "sampleAnswer": "Em từ chối dứt khoát và khuyên bạn dừng lại, giải thích tác hại của ma túy; em khuyên bạn đi khám và báo cho thầy cô, bố mẹ để cùng giúp bạn.", "keywords": ["từ chối", "khuyên bạn", "báo cho thầy cô"], "explanation": "Từ chối, khuyên bạn dừng lại và báo người lớn để cùng giúp bạn.", "id": "horse-m-24"},
    {"stall": "horse", "difficulty": "medium", "type": "short", "question": "Em bị một người lớn dọa sẽ đánh nếu không giúp chuyển một gói hàng bọc kín. Nếu là em, em sẽ làm gì?", "answer": "Em ưu tiên an toàn, tìm cách rời khỏi chỗ nguy hiểm, không nhận gói hàng và hét lớn để kêu cứu; sau đó em báo ngay cho công an và bố mẹ.", "sampleAnswer": "Em ưu tiên an toàn, tìm cách rời khỏi chỗ nguy hiểm, không nhận gói hàng và hét lớn để kêu cứu; sau đó em báo ngay cho công an và bố mẹ.", "keywords": ["an toàn", "rời khỏi", "không nhận", "báo ngay cho công an"], "explanation": "Ưu tiên an toàn, không nhận hàng và báo công an là cách xử lý khi bị đe dọa.", "id": "horse-m-25"},
    {"stall": "horse", "difficulty": "medium", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "Khi bị rủ rê dùng ma túy, em có thể từ chối dứt khoát và rời khỏi nơi đó.", "answer": true}, {"text": "Giữ bí mật, không báo ai khi thấy bạn dùng ma túy là cách giúp bạn tốt nhất.", "answer": false}, {"text": "Người dưới 18 tuổi dùng ma túy vẫn bị xử lý và có thể phải cai nghiện.", "answer": true}], "explanation": "Cần báo người lớn để giúp bạn; người chưa thành niên vi phạm vẫn bị xử lý theo quy định.", "id": "horse-m-26"},
    {"stall": "horse", "difficulty": "medium", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "Đi cùng bạn tin cậy khi đến nơi lạ giúp giảm nguy cơ bị rủ rê.", "answer": true}, {"text": "Lưu lại tin nhắn rủ rê của người lạ là việc làm cần thiết.", "answer": true}, {"text": "Nhận tiền chuyển hàng hộ người lạ là việc làm an toàn.", "answer": false}], "explanation": "Đi cùng bạn và lưu bằng chứng là đúng; nhận chuyển hàng hộ người lạ có thể bị lợi dụng vận chuyển ma túy.", "id": "horse-m-27"},
    {"stall": "horse", "difficulty": "medium", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "Mua bán, vận chuyển ma túy bị pháp luật nghiêm cấm.", "answer": true}, {"text": "Thuốc lá điện tử được phép sử dụng trong trường học.", "answer": false}, {"text": "Bịa đặt, kỳ thị người nhiễm HIV là hành vi vi phạm pháp luật.", "answer": true}, {"text": "Người từ đủ 16 tuổi phải chịu trách nhiệm hình sự về mọi tội phạm.", "answer": true}], "explanation": "Mua bán, vận chuyển ma túy bị cấm; thuốc lá điện tử bị cấm; kỳ thị người nhiễm HIV vi phạm pháp luật; đủ 16 tuổi chịu trách nhiệm hình sự về mọi tội.", "id": "horse-m-28"},
    {"stall": "horse", "difficulty": "medium", "type": "match", "question": "Ghép mỗi hành vi với quy định pháp luật tương ứng.", "pairs": [{"left": "Sử dụng trái phép chất ma túy", "right": "Bị xử lý hành chính hoặc hình sự"}, {"left": "Mua bán ma túy", "right": "Bị truy cứu trách nhiệm hình sự nghiêm khắc"}, {"left": "Bịa đặt, kỳ thị người nhiễm HIV", "right": "Là hành vi vi phạm pháp luật"}], "explanation": "Mỗi hành vi vi phạm đều có quy định xử lý tương ứng theo pháp luật.", "id": "horse-m-29"},
    {"stall": "horse", "difficulty": "medium", "type": "match", "question": "Ghép mỗi tình huống với cách ứng xử an toàn tương ứng.", "pairs": [{"left": "Người lạ nhờ vận chuyển gói hàng kín trả tiền cao", "right": "Không nhận, cảnh giác và báo công an"}, {"left": "Bạn rủ thử thuốc lá điện tử ở trường", "right": "Từ chối, rời đi và báo thầy cô"}, {"left": "Nhận tin nhắn rủ rê qua mạng", "right": "Lưu bằng chứng và báo người lớn"}], "explanation": "Mỗi tình huống cần cách ứng xử an toàn: từ chối, rời đi, báo người lớn hoặc công an.", "id": "horse-m-30"},
    {"stall": "horse", "difficulty": "medium", "type": "match", "question": "Ghép mỗi kỹ năng với mô tả đúng.", "pairs": [{"left": "Nói không rõ ràng", "right": "Từ chối dứt khoát lời rủ rê"}, {"left": "Đi cùng bạn tin cậy", "right": "Giảm nguy cơ bị cô lập, ép buộc"}, {"left": "Báo người lớn tin cậy", "right": "Tìm sự hỗ trợ khi gặp nguy hiểm"}], "explanation": "Nói không rõ ràng, đi cùng bạn tin cậy và báo người lớn là các kỹ năng từ chối quan trọng.", "id": "horse-m-31"},
    {"stall": "horse", "difficulty": "medium", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Khi bị rủ rê dùng ma túy, em cần ___ dứt khoát, ___ khỏi nơi nguy hiểm và ___ cho người lớn tin cậy.", "blanks": ["từ chối", "rời", "báo"], "bank": ["từ chối", "rời", "báo", "im lặng", "ở lại", "thử"], "explanation": "Ba bước ứng xử: từ chối dứt khoát, rời khỏi nơi nguy hiểm và báo người lớn tin cậy.", "id": "horse-m-32"},
    {"stall": "horse", "difficulty": "medium", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Nhận được tin nhắn rủ rê qua mạng, em cần ___ bằng chứng và ___ người lạ, đồng thời ___ cho bố mẹ.", "blanks": ["lưu", "chặn", "báo"], "bank": ["lưu", "chặn", "báo", "xóa", "gặp", "mời"], "explanation": "Cần lưu bằng chứng, chặn người lạ và báo cho bố mẹ khi bị rủ rê qua mạng.", "id": "horse-m-33"},
    // ----- KHÓ: 33 câu -----
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Một người bạn quen qua mạng rủ em chuyển một gói hàng không rõ nội dung, trả tiền cao và dặn giữ bí mật. Phân tích nào đúng nhất?", "options": ["Đây là việc làm thêm an toàn, nên nhận", "Đây là dấu hiệu bị dụ vận chuyển ma túy, cần từ chối và báo công an", "Chỉ cần không mở gói hàng là an toàn", "Nên nhận nếu tiền công cao"], "answer": 1, "explanation": "Nhận chuyển hàng kín, tiền cao, giữ bí mật là dấu hiệu điển hình của việc bị lợi dụng vận chuyển ma túy.", "id": "horse-h-01"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Vì sao người từ đủ 14 đến dưới 16 tuổi vẫn có thể bị truy cứu trách nhiệm hình sự về tội phạm ma túy?", "options": ["Vì mọi tội phạm ma túy đều là tội ít nghiêm trọng", "Vì các em không được bảo vệ", "Vì pháp luật áp dụng như người lớn", "Vì nhiều tội phạm ma túy thuộc nhóm tội rất nghiêm trọng và đặc biệt nghiêm trọng"], "answer": 3, "explanation": "Nhiều tội phạm về ma túy thuộc nhóm tội rất nghiêm trọng và đặc biệt nghiêm trọng, nên người từ đủ 14 tuổi có thể phải chịu trách nhiệm hình sự.", "id": "horse-h-02"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Bị bạn bè quay video và đe dọa phát tán nếu không thử ma túy. Cách ứng xử nào đúng nhất?", "options": ["Thử để không bị phát tán", "Tự xóa video của bạn", "Ưu tiên an toàn, tìm cách rời đi, báo công an và người lớn; hành vi đe dọa đó là vi phạm pháp luật", "Đưa tiền cho bạn"], "answer": 2, "explanation": "Ưu tiên an toàn, rời đi và báo công an, người lớn; hành vi đe dọa, quay video ép buộc là vi phạm pháp luật.", "id": "horse-h-03"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Vì sao hành vi môi giới ma túy của học sinh cũng bị pháp luật xử lý?", "options": ["Vì môi giới giúp người khác vui", "Vì môi giới ma túy là hành vi bị nghiêm cấm và bị truy cứu trách nhiệm", "Vì môi giới không liên quan pháp luật", "Vì chỉ người lớn mới bị xử lý"], "answer": 1, "explanation": "Môi giới ma túy là hành vi bị Luật Phòng, chống ma túy nghiêm cấm và bị truy cứu trách nhiệm.", "id": "horse-h-04"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Phân tích nào đúng về việc giữ bí mật khi biết bạn bị lôi kéo dùng ma túy?", "options": ["Giữ bí mật có thể khiến bạn càng lún sâu, cần báo người lớn tin cậy để giúp bạn", "Giữ bí mật là giúp bạn", "Nên kể cho cả trường biết", "Nên tự mình khuyên bạn là đủ"], "answer": 0, "explanation": "Giữ bí mật có thể khiến bạn lún sâu hơn; cần báo người lớn tin cậy để giúp bạn kịp thời.", "id": "horse-h-05"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Tình huống: em vô tình nghe nhóm người bàn bạc mua bán ma túy. Việc làm đúng nhất là:", "options": ["Kể cho bạn bè để nổi tiếng", "Tự mình điều tra", "Bình tĩnh, không để lộ, ghi nhớ thông tin và báo ngay cho công an", "Coi như không biết"], "answer": 2, "explanation": "Bình tĩnh, không để lộ và báo ngay cho công an là việc làm đúng và an toàn.", "id": "horse-h-06"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Vì sao việc nhận kẹo hoặc nước từ người lạ có thể nguy hiểm?", "options": ["Vì có thể chứa chất gây nghiện trá hình và bị pháp luật cấm", "Vì giá rẻ", "Vì vị ngọt", "Vì người lạ tốt bụng"], "answer": 0, "explanation": "Kẹo, nước từ người lạ có thể chứa chất gây nghiện trá hình và bị pháp luật cấm.", "id": "horse-h-07"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Nếu bạn em bị người khác đe dọa ép vận chuyển ma túy, em nên:", "options": ["Khuyên bạn làm theo để an toàn", "Giúp bạn chuyển cùng", "Im lặng", "Khuyên bạn không thực hiện, giữ an toàn và báo ngay công an, người lớn"], "answer": 3, "explanation": "Khuyên bạn không thực hiện, giữ an toàn và báo ngay công an, người lớn.", "id": "horse-h-08"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Nhận định nào đúng về trách nhiệm pháp lý của người chưa thành niên phạm tội ma túy?", "options": ["Không bao giờ bị xử lý", "Vẫn bị xử lý tùy độ tuổi và mức độ tội phạm, có thể bị đưa đi cai nghiện", "Chỉ bị phạt tiền", "Được miễn mọi trách nhiệm"], "answer": 1, "explanation": "Người chưa thành niên phạm tội ma túy vẫn bị xử lý tùy độ tuổi, mức độ và có thể phải cai nghiện.", "id": "horse-h-09"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Vì sao cần cẩn trọng với các lời đề nghị kiếm tiền nhanh từ người mới quen?", "options": ["Vì tiền nhiều quá", "Vì mất thời gian", "Vì có thể là chiêu dụ dỗ vận chuyển ma túy, đẩy em vào vòng lao lý", "Vì không uy tín"], "answer": 2, "explanation": "Lời đề nghị kiếm tiền nhanh có thể là chiêu dụ dỗ vận chuyển ma túy, đẩy em vào vòng lao lý.", "id": "horse-h-10"},
    {"stall": "horse", "difficulty": "hard", "type": "short", "question": "Một người quen nhờ em chuyển giúp một gói hàng được bọc kín, trả tiền công cao và dặn đừng mở ra, đừng nói với ai. Nếu là em, em sẽ xử lý thế nào?", "answer": "Em từ chối ngay và tuyệt đối không nhận gói hàng; đây là dấu hiệu bị dụ vận chuyển ma túy, em cần cảnh giác, không đi theo, rời khỏi đó và báo ngay cho bố mẹ, thầy cô hoặc công an.", "sampleAnswer": "Em từ chối ngay và tuyệt đối không nhận gói hàng; đây là dấu hiệu bị dụ vận chuyển ma túy, em cần cảnh giác, không đi theo, rời khỏi đó và báo ngay cho bố mẹ, thầy cô hoặc công an.", "keywords": ["từ chối", "không nhận", "cảnh giác", "công an"], "explanation": "Nhận chuyển hàng bọc kín trả tiền cao là dấu hiệu điển hình của việc bị lợi dụng vận chuyển ma túy; phải từ chối và báo người lớn, công an.", "id": "horse-h-11"},
    {"stall": "horse", "difficulty": "hard", "type": "short", "question": "Một nhóm bạn cũ gửi tin nhắn rủ em thử thuốc vui và đe dọa nếu em kể với người lớn sẽ bị đánh. Nếu là em, em sẽ xử lý thế nào?", "answer": "Em không thử và giữ vững lập trường; em lưu lại tin nhắn đe dọa làm bằng chứng, không đi theo nhóm bạn, và báo ngay cho bố mẹ, thầy cô hoặc công an vì hành vi đe dọa là vi phạm pháp luật.", "sampleAnswer": "Em không thử và giữ vững lập trường; em lưu lại tin nhắn đe dọa làm bằng chứng, không đi theo nhóm bạn, và báo ngay cho bố mẹ, thầy cô hoặc công an vì hành vi đe dọa là vi phạm pháp luật.", "keywords": ["không thử", "lưu lại", "báo ngay cho bố mẹ"], "explanation": "Không thử, lưu bằng chứng và báo người lớn, công an là cách xử lý khi bị đe dọa.", "id": "horse-h-12"},
    {"stall": "horse", "difficulty": "hard", "type": "short", "question": "Em phát hiện bạn thân đang giữ một gói chất lạ trong cặp và nói là do người khác gửi giữ hộ để lấy tiền. Nếu là em, em sẽ xử lý thế nào?", "answer": "Em khuyên bạn không giữ và giao nộp ngay, giải thích rằng tàng trữ ma túy dù giữ hộ vẫn bị pháp luật xử lý; em cùng bạn báo cho bố mẹ, thầy cô hoặc công an để xử lý kịp thời.", "sampleAnswer": "Em khuyên bạn không giữ và giao nộp ngay, giải thích rằng tàng trữ ma túy dù giữ hộ vẫn bị pháp luật xử lý; em cùng bạn báo cho bố mẹ, thầy cô hoặc công an để xử lý kịp thời.", "keywords": ["không giữ", "tàng trữ", "báo cho bố mẹ"], "explanation": "Tàng trữ ma túy dù giữ hộ vẫn bị pháp luật xử lý; cần khuyên bạn giao nộp và báo người lớn.", "id": "horse-h-13"},
    {"stall": "horse", "difficulty": "hard", "type": "short", "question": "Bị một người lạ chặn đường, ép em cầm một túi nhỏ mang đến địa chỉ khác, dọa nếu không làm sẽ gặp chuyện. Nếu là em, em sẽ làm gì?", "answer": "Em ưu tiên bảo đảm an toàn, tìm cách rời khỏi nơi nguy hiểm và hô hoán kêu cứu; em không nhận túi hàng, sau đó báo ngay cho công an và bố mẹ để được bảo vệ.", "sampleAnswer": "Em ưu tiên bảo đảm an toàn, tìm cách rời khỏi nơi nguy hiểm và hô hoán kêu cứu; em không nhận túi hàng, sau đó báo ngay cho công an và bố mẹ để được bảo vệ.", "keywords": ["an toàn", "rời khỏi", "không nhận", "báo ngay cho công an"], "explanation": "Ưu tiên an toàn, không nhận túi hàng và báo công an là cách xử lý khi bị ép buộc.", "id": "horse-h-14"},
    {"stall": "horse", "difficulty": "hard", "type": "short", "question": "Em bị rủ rê tham gia bán hàng online kiếm tiền, sau đó phát hiện đó là vận chuyển chất cấm cho một nhóm. Nếu là em, em sẽ xử lý thế nào?", "answer": "Em dừng ngay công việc, không tiếp tục vận chuyển và lưu lại mọi bằng chứng như tin nhắn, số điện thoại; em báo ngay cho công an để tránh bị lợi dụng phạm tội và không giữ bí mật vì việc này vi phạm pháp luật.", "sampleAnswer": "Em dừng ngay công việc, không tiếp tục vận chuyển và lưu lại mọi bằng chứng như tin nhắn, số điện thoại; em báo ngay cho công an để tránh bị lợi dụng phạm tội và không giữ bí mật vì việc này vi phạm pháp luật.", "keywords": ["dừng ngay", "lưu lại", "báo ngay cho công an"], "explanation": "Dừng ngay, lưu bằng chứng và báo công an để không bị lợi dụng vận chuyển chất cấm.", "id": "horse-h-15"},
    {"stall": "horse", "difficulty": "hard", "type": "short", "question": "Một người anh quen biết rủ em thử ma túy đá với lời hứa chỉ một lần không sao. Nếu là em, em sẽ xử lý thế nào?", "answer": "Em từ chối dứt khoát, không thử dù bị chê hay bị hứa hẹn; em giải thích chỉ một lần cũng có thể gây nghiện và hủy hoại tương lai, rời khỏi đó và báo cho bố mẹ để được hỗ trợ.", "sampleAnswer": "Em từ chối dứt khoát, không thử dù bị chê hay bị hứa hẹn; em giải thích chỉ một lần cũng có thể gây nghiện và hủy hoại tương lai, rời khỏi đó và báo cho bố mẹ để được hỗ trợ.", "keywords": ["từ chối", "không thử", "báo cho bố mẹ"], "explanation": "Từ chối dứt khoát, không thử và báo bố mẹ là cách xử lý đúng trước lời hứa chỉ một lần.", "id": "horse-h-16"},
    {"stall": "horse", "difficulty": "hard", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "Nhận lời vận chuyển gói hàng bọc kín trả tiền cao có thể khiến em bị lợi dụng vận chuyển ma túy và vi phạm pháp luật.", "answer": true}, {"text": "Chỉ cần không mở gói hàng thì việc vận chuyển giúp người khác luôn an toàn.", "answer": false}, {"text": "Nhiều tội phạm về ma túy thuộc nhóm tội rất nghiêm trọng nên người từ đủ 14 tuổi có thể phải chịu trách nhiệm hình sự.", "answer": true}], "explanation": "Vận chuyển hàng kín, tiền cao là dấu hiệu bị lợi dụng; không mở hàng không bảo đảm an toàn; tội ma túy rất nghiêm trọng nên từ 14 tuổi có thể chịu trách nhiệm hình sự.", "id": "horse-h-17"},
    {"stall": "horse", "difficulty": "hard", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "Bị đe dọa ép dùng ma túy thì nên ưu tiên an toàn, rời đi và báo người lớn, công an.", "answer": true}, {"text": "Quay video đe dọa người khác buộc dùng ma túy là hành vi không vi phạm pháp luật.", "answer": false}, {"text": "Lưu lại bằng chứng tin nhắn rủ rê là việc làm cần thiết.", "answer": true}], "explanation": "Ưu tiên an toàn và báo công an là đúng; quay video đe dọa ép buộc là hành vi vi phạm pháp luật.", "id": "horse-h-18"},
    {"stall": "horse", "difficulty": "hard", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "Người dưới 18 tuổi phạm tội ma túy không bao giờ bị xử lý.", "answer": false}, {"text": "Bịa đặt, xúc phạm, kỳ thị người nhiễm HIV là hành vi vi phạm pháp luật.", "answer": true}, {"text": "Giữ bí mật khi biết bạn vận chuyển ma túy là cách giúp bạn tốt nhất.", "answer": false}, {"text": "Báo cho người lớn tin cậy khi phát hiện dấu hiệu liên quan ma túy là việc nên làm.", "answer": true}], "explanation": "Người dưới 18 tuổi phạm tội ma túy vẫn bị xử lý; kỳ thị người nhiễm HIV vi phạm pháp luật; giữ bí mật cho bạn là sai; báo người lớn là đúng.", "id": "horse-h-19"},
    {"stall": "horse", "difficulty": "hard", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "Học sinh không thể bị truy cứu trách nhiệm hình sự về tội mua bán ma túy.", "answer": false}, {"text": "Người từ đủ 16 tuổi phải chịu trách nhiệm hình sự về mọi tội phạm.", "answer": true}, {"text": "Từ chối rõ ràng và đi cùng bạn tin cậy giúp em an toàn hơn trước lời rủ rê.", "answer": true}], "explanation": "Học sinh vẫn có thể bị truy cứu trách nhiệm hình sự về tội ma túy; đủ 16 tuổi chịu trách nhiệm về mọi tội; từ chối rõ ràng và đi cùng bạn tin cậy giúp an toàn.", "id": "horse-h-20"},
    {"stall": "horse", "difficulty": "hard", "type": "tf", "question": "Đúng hay sai?", "statements": [{"text": "Việc bán thuốc lá điện tử cho học sinh là hành vi bị pháp luật cấm.", "answer": true}, {"text": "Chỉ người lớn mới có thể bị nghiện ma túy.", "answer": false}, {"text": "Khi bị ép vận chuyển ma túy, em nên báo ngay cho công an và người lớn.", "answer": true}], "explanation": "Thuốc lá điện tử bị cấm; người ở mọi lứa tuổi đều có thể bị nghiện; báo công an khi bị ép vận chuyển ma túy là đúng.", "id": "horse-h-21"},
    {"stall": "horse", "difficulty": "hard", "type": "match", "question": "Ghép mỗi tình huống với cách ứng xử an toàn tương ứng.", "pairs": [{"left": "Bạn rủ thử thuốc lá điện tử lạ", "right": "Từ chối dứt khoát, rời đi và báo người lớn"}, {"left": "Người lạ nhờ vận chuyển gói hàng kín", "right": "Không nhận, cảnh giác và báo công an"}, {"left": "Bị đe dọa ép dùng chất lạ", "right": "Ưu tiên an toàn, tìm cách rời đi và gọi trợ giúp"}], "explanation": "Mỗi tình huống nguy hiểm đều có cách ứng xử an toàn: từ chối, rời đi, báo người lớn, công an.", "id": "horse-h-22"},
    {"stall": "horse", "difficulty": "hard", "type": "match", "question": "Ghép mỗi hành vi với quy định pháp luật tương ứng.", "pairs": [{"left": "Mua bán, vận chuyển ma túy", "right": "Bị pháp luật nghiêm cấm và truy cứu trách nhiệm"}, {"left": "Sử dụng trái phép chất ma túy", "right": "Bị xử lý hành chính hoặc hình sự"}, {"left": "Kỳ thị người nhiễm HIV", "right": "Là hành vi vi phạm pháp luật"}, {"left": "Bán thuốc lá điện tử cho học sinh", "right": "Bị pháp luật cấm từ 1/1/2025"}], "explanation": "Mỗi hành vi vi phạm đều có quy định xử lý tương ứng theo pháp luật.", "id": "horse-h-23"},
    {"stall": "horse", "difficulty": "hard", "type": "match", "question": "Ghép mỗi dấu hiệu với nguy cơ tương ứng.", "pairs": [{"left": "Được nhờ chuyển hàng bọc kín, trả tiền cao", "right": "Có thể bị dụ vận chuyển ma túy"}, {"left": "Được mời kẹo, nước lạ miễn phí", "right": "Có thể là chất gây nghiện trá hình"}, {"left": "Bị đe dọa nếu kể với người lớn", "right": "Bị ép buộc, cần báo công an ngay"}], "explanation": "Các dấu hiệu này đều là nguy cơ bị lợi dụng hoặc ép buộc liên quan ma túy.", "id": "horse-h-24"},
    {"stall": "horse", "difficulty": "hard", "type": "match", "question": "Ghép mỗi tình huống với hình thức hỗ trợ phù hợp.", "pairs": [{"left": "Bị ép dùng ma túy nơi công cộng", "right": "Hô hoán kêu cứu và gọi công an"}, {"left": "Nhận tin nhắn rủ rê qua mạng", "right": "Lưu bằng chứng và báo bố mẹ, thầy cô"}, {"left": "Phát hiện bạn vận chuyển ma túy", "right": "Khuyên bạn dừng lại và báo người lớn"}], "explanation": "Mỗi tình huống cần hình thức hỗ trợ phù hợp để bảo đảm an toàn.", "id": "horse-h-25"},
    {"stall": "horse", "difficulty": "hard", "type": "match", "question": "Ghép mỗi hành vi với mức trách nhiệm pháp lý phù hợp.", "pairs": [{"left": "Người từ đủ 16 tuổi phạm tội", "right": "Chịu trách nhiệm hình sự về mọi tội phạm"}, {"left": "Người từ đủ 14 đến dưới 16 tuổi phạm tội rất nghiêm trọng", "right": "Phải chịu trách nhiệm hình sự"}, {"left": "Người dưới 18 tuổi dùng ma túy", "right": "Vẫn bị xử lý, có thể phải cai nghiện"}], "explanation": "Trách nhiệm pháp lý phụ thuộc độ tuổi và mức độ tội phạm theo quy định.", "id": "horse-h-26"},
    {"stall": "horse", "difficulty": "hard", "type": "match", "question": "Ghép mỗi kỹ năng từ chối với cách thực hiện đúng.", "pairs": [{"left": "Nói không rõ ràng", "right": "Từ chối dứt khoát, không thử dù bị chê"}, {"left": "Giữ giới hạn với bạn xấu", "right": "Không tham gia việc làm sai, hạn chế gần gũi"}, {"left": "Lưu bằng chứng khi bị rủ rê qua mạng", "right": "Chụp lại tin nhắn và báo người lớn tin cậy"}], "explanation": "Mỗi kỹ năng từ chối có cách thực hiện cụ thể giúp em bảo vệ bản thân.", "id": "horse-h-27"},
    {"stall": "horse", "difficulty": "hard", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Khi bị nhờ vận chuyển gói hàng bọc kín trả tiền cao, em cần ___ ngay, tuyệt đối không ___ gói hàng và ___ cho công an.", "blanks": ["từ chối", "nhận", "báo"], "bank": ["từ chối", "nhận", "báo", "đồng ý", "mở", "giấu"], "explanation": "Từ chối ngay, không nhận gói hàng và báo công an để tránh bị lợi dụng vận chuyển ma túy.", "id": "horse-h-28"},
    {"stall": "horse", "difficulty": "hard", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Nếu bị đe dọa ép dùng ma túy, em cần ưu tiên ___, tìm cách ___ khỏi nơi nguy hiểm và ___ trợ giúp.", "blanks": ["an toàn", "rời", "gọi"], "bank": ["an toàn", "rời", "gọi", "ở lại", "chống trả", "im lặng"], "explanation": "Ưu tiên an toàn, rời khỏi nơi nguy hiểm và gọi trợ giúp khi bị đe dọa ép dùng ma túy.", "id": "horse-h-29"},
    {"stall": "horse", "difficulty": "hard", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Khi nhận tin nhắn rủ rê qua mạng, em cần ___ lại bằng chứng, ___ người lạ và ___ cho người lớn tin cậy.", "blanks": ["lưu", "chặn", "báo"], "bank": ["lưu", "chặn", "báo", "xóa", "gặp", "khoe"], "explanation": "Lưu bằng chứng, chặn người lạ và báo người lớn tin cậy khi bị rủ rê qua mạng.", "id": "horse-h-30"},
    {"stall": "horse", "difficulty": "hard", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Theo pháp luật, người từ đủ ___ tuổi phải chịu trách nhiệm hình sự về mọi tội phạm; người từ đủ 14 đến dưới 16 tuổi chịu trách nhiệm về tội rất ___ và đặc biệt nghiêm trọng.", "blanks": ["16", "nghiêm trọng"], "bank": ["16", "nghiêm trọng", "18", "nhẹ", "bình thường"], "explanation": "Người từ đủ 16 tuổi chịu trách nhiệm hình sự về mọi tội; người từ đủ 14 đến dưới 16 tuổi chịu trách nhiệm về tội rất nghiêm trọng và đặc biệt nghiêm trọng.", "id": "horse-h-31"},
    {"stall": "horse", "difficulty": "hard", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Từ ngày 1/1/2025, thuốc lá ___ và thuốc lá nung nóng bị ___ theo quyết định của Quốc hội.", "blanks": ["điện tử", "cấm"], "bank": ["điện tử", "cấm", "truyền thống", "cho phép", "khuyến khích"], "explanation": "Thuốc lá điện tử và thuốc lá nung nóng bị cấm từ ngày 1/1/2025.", "id": "horse-h-32"},
    {"stall": "horse", "difficulty": "hard", "type": "fill", "question": "Chọn từ thích hợp để hoàn thiện câu sau.", "sentence": "Khi biết bạn bị lôi kéo dùng ma túy, em không nên ___ bí mật mà cần ___ cho người lớn tin cậy để ___ cho bạn.", "blanks": ["giữ", "báo", "giúp"], "bank": ["giữ", "báo", "giúp", "che", "khoe", "mặc kệ"], "explanation": "Không nên giữ bí mật mà cần báo người lớn tin cậy để giúp bạn.", "id": "horse-h-33"},
  ];

  return { duck: duck, shoot: shoot, horse: horse };
})();

/* ==========================================================================
   QUẢN LÝ LƯỢT CHƠI
   - Mỗi học sinh + độ khó có một lượt chơi gồm ĐÚNG 1 gian hàng (10 câu).
   - Ngân hàng vẫn rút sẵn 10 câu cho mỗi quầy: duck / shoot / horse,
     nhưng học sinh chỉ được hoàn thành DUY NHẤT 1 quầy trong một lượt.
   - Thang điểm: mỗi câu đúng +10 điểm (tối đa 100 điểm cho 10 câu).
   - Chuỗi combo: đúng liên tiếp từ 4 câu (không dùng Retry) được +5 điểm thưởng/câu,
     kèm pháo hoa chúc mừng "BÙNG NỔ XUÂN".
   - Sau khi xong 10/10 câu sẽ mở Bao Lì Xì Tết theo Điểm số + Độ khó.
   - Lưu vào localStorage để 3 game đọc lại đúng bộ câu của lượt.
   ========================================================================== */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'fair_question_rounds_v1';
  var PLAYER_KEY = 'fair_player_state';
  var PROGRESS_KEY = 'fair_round_progress_v1';
  var REWARD_KEY = 'fair_reward_history_v1';
  var COMBO_KEY = 'fair_combo_v1';
  var COMBO_THRESHOLD = 4;
  var COMBO_BONUS = 5;
  var PER_STALL = 10;
  /* 6 quầy: 3 quầy chính (duck/shoot/horse) + 3 quầy tượng trưng (tohe/dua/wheel).
     Cả 6 quầy đều dùng chung cơ chế hỏi đáp: 10 câu/lượt, mỗi câu đúng +10 điểm. */
  var STALL_KEYS = ['duck', 'shoot', 'horse', 'tohe', 'dua', 'wheel'];
  var ROUND_SIZE = STALL_KEYS.length * PER_STALL;
  var STALLS = {
    duck: { key: 'duck', name: 'Quầy Bắt Vịt', game: 'game-duck.html' },
    shoot: { key: 'shoot', name: 'Quầy Bắn Bóng', game: 'game-shoot.html' },
    horse: { key: 'horse', name: 'Quầy Đua Ngựa', game: 'game-horse.html' },
    tohe: { key: 'tohe', name: 'Quầy Nặn Tò He', game: '' },
    dua: { key: 'dua', name: 'Quầy Bốc Đũa May Mắn', game: '' },
    wheel: { key: 'wheel', name: 'Quầy Vòng Quay May Mắn', game: '' }
  };
  var LABELS = { easy: 'DỄ', medium: 'TRUNG BÌNH', hard: 'KHÓ' };
  /* Bảng tiền Bao Lì Xì Tết theo Điểm số (0-100) và Độ khó đã quay trúng. */
  var ENVELOPE = {
    easy: { high: 200000, mid: 100000, low: 50000, base: 20000 },
    medium: { high: 300000, mid: 200000, low: 100000, base: 50000 },
    hard: { high: 500000, mid: 300000, low: 200000, base: 100000 }
  };

  function envelopeTier(score) {
    var s = Number(score);
    if (!isFinite(s)) s = 0;
    s = Math.max(0, Math.min(100, s));
    if (s >= 90) return 'high';
    if (s >= 70) return 'mid';
    if (s >= 50) return 'low';
    return 'base';
  }

  function calcEnvelope(score, difficulty) {
    var row = ENVELOPE[normalizeDifficulty(difficulty)];
    return row[envelopeTier(score)];
  }

  function formatMoney(value) {
    var n = Number(value) || 0;
    return n.toLocaleString('vi-VN') + ' VNĐ';
  }

  function stallName(key) {
    return STALLS[key] ? STALLS[key].name : '';
  }

  var bank = global.CAU_HOI_300 || {};

  function normalizeName(value) {
    return String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
  }

  function normalizeDifficulty(value) {
    var key = String(value == null ? '' : value).toLowerCase().trim();
    return LABELS[key] ? key : 'medium';
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  /* 3 quầy tượng trưng (Nặn Tò He / Bốc Đũa / Vòng Quay) dùng chung ngân hàng câu hỏi
     với 3 quầy chính, nhưng tách ID riêng để tiến độ mỗi quầy không trùng nhau. */
  var NEW_STALL_SOURCE = { tohe: 'duck', dua: 'shoot', wheel: 'horse' };
  Object.keys(NEW_STALL_SOURCE).forEach(function (stall) {
    var src = bank[NEW_STALL_SOURCE[stall]];
    if (!Array.isArray(src)) { bank[stall] = []; return; }
    bank[stall] = src.map(function (item) {
      var copy = clone(item);
      copy.id = stall + '-' + item.id;
      copy.stall = stall;
      return copy;
    });
  });

  var bankById = (function () {
    var map = Object.create(null);
    STALL_KEYS.forEach(function (stall) {
      var list = bank[stall];
      if (!Array.isArray(list)) return;
      list.forEach(function (item) {
        if (item && item.id) map[item.id] = item;
      });
    });
    return map;
  })();

  function hydrateQuestion(question) {
    if (!question || typeof question !== 'object') return question;
    var ref = question.id ? bankById[question.id] : null;
    if (ref) {
      if (ref.type === 'short' || question.type === 'short') {
        if (!question.answer && ref.answer) question.answer = ref.answer;
        if (!question.sampleAnswer && (ref.sampleAnswer || ref.answer)) {
          question.sampleAnswer = ref.sampleAnswer || ref.answer;
        }
        if ((!Array.isArray(question.keywords) || !question.keywords.length) && Array.isArray(ref.keywords)) {
          question.keywords = ref.keywords.slice();
        }
      }
    }
    if (question.type === 'short') {
      if (!question.sampleAnswer && typeof question.answer === 'string') question.sampleAnswer = question.answer;
      if (typeof question.answer !== 'string' && question.sampleAnswer) question.answer = question.sampleAnswer;
    }
    return question;
  }

  function hydrateRound(round) {
    if (!round || !round.questions) return round;
    STALL_KEYS.forEach(function (stall) {
      var list = round.questions[stall];
      if (!Array.isArray(list)) return;
      for (var i = 0; i < list.length; i += 1) {
        hydrateQuestion(list[i]);
      }
    });
    return round;
  }

  function normalizeEssayText(text) {
    var s = String(text == null ? '' : text);
    if (typeof s.normalize === 'function') s = s.normalize('NFC');
    s = s.toLowerCase();
    s = s.replace(/\bvi[\s-]*r[uú]t\b|\bvirus\b/g, 'vi rút');
    s = s.replace(/[^\p{L}\p{N}\s]/gu, ' ');
    return s.replace(/\s+/g, ' ').trim();
  }

  function stripVietnameseAccents(text) {
    var s = String(text == null ? '' : text);
    if (typeof s.normalize === 'function') {
      s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }
    return s.replace(/đ/g, 'd').replace(/Đ/g, 'd');
  }

  function matchesEssayKeyword(paddedAnswer, paddedNoAccentAnswer, keyword) {
    var normKw = normalizeEssayText(keyword);
    if (!normKw) return false;
    if (paddedAnswer.indexOf(' ' + normKw + ' ') !== -1) return true;
    if (normKw.indexOf(' ') !== -1 || normKw.length >= 5) {
      var noAccentKw = stripVietnameseAccents(normKw);
      if (paddedNoAccentAnswer.indexOf(' ' + noAccentKw + ' ') !== -1) return true;
    }
    return false;
  }

  function gradeEssay(question, studentAnswer) {
    var q = hydrateQuestion(question ? clone(question) : {});
    var sampleAnswer = '';
    if (q && typeof q.answer === 'string' && q.answer) sampleAnswer = q.answer;
    else if (q && q.sampleAnswer) sampleAnswer = String(q.sampleAnswer);

    var keywords = q && Array.isArray(q.keywords)
      ? q.keywords.map(function (k) { return String(k || '').trim(); }).filter(Boolean)
      : [];

    var normalizedAnswer = normalizeEssayText(studentAnswer);
    if (!normalizedAnswer) {
      return {
        passed: false,
        empty: true,
        matchedCount: 0,
        totalKeywords: keywords.length,
        ratio: 0,
        percent: 0,
        matchedKeywords: [],
        sampleAnswer: sampleAnswer
      };
    }

    var paddedAnswer = ' ' + normalizedAnswer + ' ';
    var paddedNoAccentAnswer = ' ' + stripVietnameseAccents(normalizedAnswer) + ' ';
    var matchedKeywords = [];
    for (var i = 0; i < keywords.length; i += 1) {
      if (matchesEssayKeyword(paddedAnswer, paddedNoAccentAnswer, keywords[i])) {
        matchedKeywords.push(keywords[i]);
      }
    }

    var totalKeywords = keywords.length;
    var matchedCount = matchedKeywords.length;
    var ratio = totalKeywords > 0 ? matchedCount / totalKeywords : 0;
    var percent = Math.round(ratio * 100);
    var passed = totalKeywords > 0 ? (matchedCount * 2 >= totalKeywords) : false;

    return {
      passed: passed,
      empty: false,
      matchedCount: matchedCount,
      totalKeywords: totalKeywords,
      ratio: ratio,
      percent: percent,
      matchedKeywords: matchedKeywords,
      sampleAnswer: sampleAnswer
    };
  }

  /* ==========================================================================
     CHẤM ĐIỂM CÁC DẠNG CÂU HỎI TƯƠNG TÁC MỚI
     - tf    : Đúng/Sai nhiều ý (phải chọn đúng TOÀN BỘ các ý mới tính đạt).
     - match : Nối cột / ghép cặp (ghép đúng toàn bộ các cặp).
     - fill  : Điền từ khóa vào chỗ trống (điền đúng toàn bộ các ô trống).
     ========================================================================== */

  function sameNormalizedText(a, b) {
    var na = normalizeEssayText(a);
    var nb = normalizeEssayText(b);
    return !!na && na === nb;
  }

  function countCorrect(details) {
    var n = 0;
    for (var i = 0; i < details.length; i += 1) {
      if (details[i].correct) n += 1;
    }
    return n;
  }

  function gradeTrueFalse(question, responses) {
    var statements = (question && Array.isArray(question.statements)) ? question.statements : [];
    var answers = Array.isArray(responses) ? responses : [];
    var details = statements.map(function (statement, index) {
      return { correct: typeof answers[index] === 'boolean' && answers[index] === !!statement.answer };
    });
    return {
      passed: statements.length > 0 && countCorrect(details) === statements.length,
      total: statements.length,
      correctCount: countCorrect(details),
      details: details,
      sampleAnswer: statements.map(function (s, i) {
        return (i + 1) + '. ' + (s.answer ? 'Đúng' : 'Sai');
      }).join(' '),
      explanation: (question && question.explanation) || ''
    };
  }

  function gradeMatch(question, responses) {
    var pairs = (question && Array.isArray(question.pairs)) ? question.pairs : [];
    var answers = Array.isArray(responses) ? responses : [];
    var details = pairs.map(function (pair, index) {
      return { correct: sameNormalizedText(answers[index], pair.right) };
    });
    return {
      passed: pairs.length > 0 && countCorrect(details) === pairs.length,
      total: pairs.length,
      correctCount: countCorrect(details),
      details: details,
      sampleAnswer: pairs.map(function (pair) { return pair.left + ' → ' + pair.right; }).join('; '),
      explanation: (question && question.explanation) || ''
    };
  }

  function gradeFill(question, responses) {
    var blanks = (question && Array.isArray(question.blanks)) ? question.blanks : [];
    var answers = Array.isArray(responses) ? responses : [];
    var details = blanks.map(function (blank, index) {
      return { correct: sameNormalizedText(answers[index], blank), answer: blank, chosen: answers[index] };
    });
    return {
      passed: blanks.length > 0 && countCorrect(details) === blanks.length,
      total: blanks.length,
      correctCount: countCorrect(details),
      details: details,
      sampleAnswer: blanks.join(', '),
      explanation: (question && question.explanation) || ''
    };
  }

  function gradeMcq(question, chosenIndex) {
    var ok = Number(chosenIndex) === Number(question && question.answer);
    return {
      passed: ok,
      total: 1,
      correctCount: ok ? 1 : 0,
      details: [{ correct: ok }],
      explanation: (question && question.explanation) || ''
    };
  }

  function gradeQuestion(question, response) {
    if (!question) return { passed: false, total: 0, correctCount: 0, details: [] };
    switch (question.type) {
      case 'short': return gradeEssay(question, response);
      case 'tf': return gradeTrueFalse(question, response);
      case 'match': return gradeMatch(question, response);
      case 'fill': return gradeFill(question, response);
      case 'mcq':
      default: return gradeMcq(question, response);
    }
  }

  function isInteractiveType(type) {
    return type === 'tf' || type === 'match' || type === 'fill';
  }

  function shuffledCopy(items) {
    var arr = (items || []).slice();
    for (var i = arr.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  var CONTROL_STYLE = 'box-sizing:border-box;padding:8px 10px;border:3px solid #1d1450;border-radius:12px;font:inherit;font-size:1rem;background:#fff;color:#1d1450';

  /* Dựng giao diện trả lời cho câu tương tác (tf / match / fill) vào `container`.
     options.onSubmit(result) được gọi khi học sinh bấm "Nộp bài",
     result chính là kết quả của gradeQuestion (có passed, correctCount, total, sampleAnswer...). */
  function renderInteractiveAnswer(container, question, options) {
    if (!container || !question || !isInteractiveType(question.type)) return null;
    var opts = options || {};
    var type = question.type;
    container.innerHTML = '';

    var controls = [];
    var submit = document.createElement('button');
    submit.type = 'button';
    submit.className = 'opt';
    submit.innerHTML = '<span class="ltr">✓</span><span>Nộp bài</span>';
    submit.disabled = true;

    function refreshSubmit() {
      var ready = controls.length > 0;
      for (var i = 0; i < controls.length; i += 1) {
        var value = controls[i]();
        var ok = (type === 'tf') ? (typeof value === 'boolean') : !!value;
        if (!ok) { ready = false; break; }
      }
      submit.disabled = !ready;
    }

    if (type === 'tf') {
      (question.statements || []).forEach(function (statement, index) {
        var row = document.createElement('div');
        row.style.cssText = 'display:flex;gap:10px;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;padding:8px 10px;border:2px solid #1d1450;border-radius:12px;background:#f7f4ff;margin-bottom:8px';
        var text = document.createElement('div');
        text.style.cssText = 'flex:1 1 220px;font-weight:700';
        text.textContent = (index + 1) + '. ' + statement.text;
        var group = document.createElement('div');
        group.style.cssText = 'display:flex;gap:8px';
        var state = { value: null };
        var btnTrue = document.createElement('button');
        var btnFalse = document.createElement('button');
        [btnTrue, btnFalse].forEach(function (b) {
          b.type = 'button';
          b.className = 'opt';
          b.style.cssText = 'padding:6px 14px;font-size:.95rem';
        });
        btnTrue.textContent = 'Đúng';
        btnFalse.textContent = 'Sai';
        function paint() {
          btnTrue.style.background = state.value === true ? '#9dffc4' : '#fff';
          btnFalse.style.background = state.value === false ? '#ffc9c9' : '#fff';
          refreshSubmit();
        }
        btnTrue.onclick = function () { state.value = true; paint(); };
        btnFalse.onclick = function () { state.value = false; paint(); };
        group.append(btnTrue, btnFalse);
        row.append(text, group);
        container.append(row);
        controls.push(function () { return state.value; });
      });
    } else if (type === 'match') {
      var rights = shuffledCopy((question.pairs || []).map(function (pair) { return pair.right; }));
      (question.pairs || []).forEach(function (pair) {
        var row = document.createElement('div');
        row.style.cssText = 'display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:6px 0';
        var left = document.createElement('div');
        left.style.cssText = 'flex:1 1 200px;font-weight:700';
        left.textContent = pair.left;
        var select = document.createElement('select');
        select.style.cssText = CONTROL_STYLE + ';flex:1 1 220px;max-width:100%';
        var placeholder = document.createElement('option');
        placeholder.value = '';
        placeholder.textContent = '-- Chọn ý để ghép --';
        select.append(placeholder);
        rights.forEach(function (right) {
          var option = document.createElement('option');
          option.value = right;
          option.textContent = right;
          select.append(option);
        });
        select.onchange = refreshSubmit;
        row.append(left, select);
        container.append(row);
        controls.push(function () { return select.value; });
      });
    } else {
      var bank = shuffledCopy(question.bank || []);
      var segments = String(question.sentence || '').split('___');
      var sentence = document.createElement('div');
      sentence.style.cssText = 'font-weight:700;line-height:2.1;margin-bottom:10px';
      segments.forEach(function (segment, index) {
        sentence.append(document.createTextNode(segment));
        if (index < segments.length - 1) {
          var select = document.createElement('select');
          select.style.cssText = CONTROL_STYLE + ';display:inline-block;width:auto;min-width:130px;padding:4px 8px;margin:0 4px';
          var ph = document.createElement('option');
          ph.value = '';
          ph.textContent = '-- chọn --';
          select.append(ph);
          bank.forEach(function (word) {
            var option = document.createElement('option');
            option.value = word;
            option.textContent = word;
            select.append(option);
          });
          select.onchange = refreshSubmit;
          sentence.append(select);
          controls.push(function () { return select.value; });
        }
      });
      container.append(sentence);
    }

    container.append(submit);

    submit.onclick = function () {
      submit.disabled = true;
      var responses = controls.map(function (getValue) { return getValue(); });
      var result = gradeQuestion(question, responses);
      result.type = type;
      if (typeof opts.onSubmit === 'function') opts.onSubmit(result);
    };

    return { submit: submit, controls: controls };
  }

  function readStore() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      if (!parsed || typeof parsed !== 'object') parsed = {};
      if (!parsed.rounds || typeof parsed.rounds !== 'object') parsed.rounds = {};
      if (!parsed.version) parsed.version = 1;
      return parsed;
    } catch (error) {
      return { version: 1, rounds: {} };
    }
  }

  function writeStore(store) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      return true;
    } catch (error) {
      return false;
    }
  }

  function readPlayer() {
    var player = {};
    try {
      var raw = global.localStorage.getItem(PLAYER_KEY);
      if (raw) player = JSON.parse(raw) || {};
    } catch (error) {
      player = {};
    }
    try {
      var params = new URLSearchParams(global.location.search || '');
      if (!player.studentName && params.get('student')) player.studentName = params.get('student');
      if (!player.difficulty && params.get('difficulty')) player.difficulty = params.get('difficulty');
      if (!player.stall && params.get('stall')) player.stall = params.get('stall');
    } catch (error) {}
    return player;
  }

  function roundKey(name, difficulty) {
    return normalizeName(name).toLowerCase() + '::' + normalizeDifficulty(difficulty);
  }

  function shuffle(items) {
    var arr = items.slice();
    for (var i = arr.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function questionsFor(stall, difficulty) {
    var list = bank[stall];
    if (!Array.isArray(list)) return [];
    var diff = normalizeDifficulty(difficulty);
    return list.filter(function (item) {
      return item && item.difficulty === diff;
    });
  }

  function drawStall(stall, difficulty, count) {
    var diff = normalizeDifficulty(difficulty);
    var pool = questionsFor(stall, diff);
    if (pool.length < count) {
      // Nếu ngân hàng thiếu câu đúng mức, bổ sung từ các mức còn lại để không vỡ lượt chơi.
      var extra = (bank[stall] || []).filter(function (item) {
        return item && item.difficulty !== diff && pool.indexOf(item) === -1;
      });
      pool = pool.concat(extra);
    }
    return shuffle(pool).slice(0, count).map(clone);
  }

  function createRound(studentName, difficulty, options) {
    var name = normalizeName(studentName) || 'Khách Tham Quan';
    var diff = normalizeDifficulty(difficulty);
    var questions = {};
    var counts = {};
    STALL_KEYS.forEach(function (stall) {
      var list = drawStall(stall, diff, PER_STALL);
      questions[stall] = list;
      counts[stall] = list.length;
    });
    var round = {
      id: 'round_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8),
      studentName: name,
      difficulty: diff,
      difficultyLabel: LABELS[diff],
      createdAt: new Date().toISOString(),
      questionCount: ROUND_SIZE,
      perStall: PER_STALL,
      counts: counts,
      questions: questions,
      source: (options && options.source) || 'wheel'
    };
    var store = readStore();
    store.rounds[roundKey(name, diff)] = round;
    store.lastRoundId = round.id;
    writeStore(store);
    return round;
  }

  function getRound(studentName, difficulty) {
    var player = readPlayer();
    var name = normalizeName(studentName || player.studentName);
    var diff = normalizeDifficulty(difficulty || player.difficulty);
    if (!name) return null;
    var store = readStore();
    var round = store.rounds[roundKey(name, diff)];
    if (round && round.questions && round.questionCount === ROUND_SIZE) return hydrateRound(round);
    return null;
  }

  function getOrCreateRound(studentName, difficulty, options) {
    var player = readPlayer();
    var name = normalizeName(studentName || player.studentName) || 'Khách Tham Quan';
    var diff = normalizeDifficulty(difficulty || player.difficulty);
    var existing = getRound(name, diff);
    if (existing && !(options && options.fresh)) return existing;
    return createRound(name, diff, options);
  }

  function startRound(studentName, difficulty, options) {
    return createRound(studentName, difficulty, options);
  }

  function getAssignedQuestions(stall, options) {
    var key = String(stall || '').toLowerCase();
    if (!STALLS[key]) return [];
    var player = readPlayer();
    var opts = options || {};
    var name = opts.studentName || player.studentName;
    var diff = opts.difficulty || player.difficulty;
    var round = getOrCreateRound(name, diff, opts);
    if (round) savePlayerState(round);
    return (round.questions && round.questions[key]) || [];
  }

  function getStallQuestions(stall, options) {
    return getAssignedQuestions(stall, options);
  }

  function readProgressStore() {
    try {
      var raw = global.localStorage.getItem(PROGRESS_KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      if (!parsed || typeof parsed !== 'object') parsed = {};
      if (!parsed.rounds || typeof parsed.rounds !== 'object') parsed.rounds = {};
      return parsed;
    } catch (error) {
      return { rounds: {} };
    }
  }

  function writeProgressStore(store) {
    try {
      global.localStorage.setItem(PROGRESS_KEY, JSON.stringify(store));
      return true;
    } catch (error) {
      return false;
    }
  }

  function roundQuestions(round) {
    var out = [];
    if (!round || !round.questions) return out;
    STALL_KEYS.forEach(function (stall) {
      (round.questions[stall] || []).forEach(function (question) {
        out.push(question);
      });
    });
    return out;
  }

  /* Xác định quầy mà một câu hỏi thuộc về. */
  function stallOfQuestion(round, questionId) {
    if (!round || !round.questions || !questionId) return null;
    var stalls = STALL_KEYS;
    for (var i = 0; i < stalls.length; i += 1) {
      var list = round.questions[stalls[i]] || [];
      for (var j = 0; j < list.length; j += 1) {
        if (list[j] && list[j].id === questionId) return stalls[i];
      }
    }
    return null;
  }

  /* Tiến độ của MỘT LƯỢT = 1 quầy duy nhất (10 câu, thang 100 điểm). */
  function getProgress(round) {
    var current = round && round.questions ? round : getRound();
    var result = {
      roundId: null,
      studentName: '',
      difficulty: '',
      difficultyLabel: '',
      total: 0,
      correct: 0,
      score: 0,
      target: PER_STALL,
      perStall: PER_STALL,
      money: 0,
      stall: null,
      stallName: '',
      completed: false,
      complete: false,
      completedStall: null,
      completedStallName: '',
      byStall: (function () {
        var map = {};
        STALL_KEYS.forEach(function (stall) { map[stall] = { total: 0, answered: 0, correct: 0 }; });
        return map;
      })()
    };
    if (!current) return result;

    result.roundId = current.id || null;
    result.studentName = current.studentName || '';
    result.difficulty = current.difficulty || '';
    result.difficultyLabel = current.difficultyLabel || LABELS[current.difficulty] || '';

    var store = readProgressStore();
    var entry = store.rounds[current.id] || {};
    var answered = entry.answered && typeof entry.answered === 'object' ? entry.answered : {};

    STALL_KEYS.forEach(function (stall) {
      var list = current.questions && current.questions[stall] ? current.questions[stall] : [];
      result.byStall[stall].total = list.length;
      list.forEach(function (question) {
        if (!question || !question.id) return;
        var record = answered[question.id];
        if (!record) return;
        result.byStall[stall].answered += 1;
        if (record.correct) {
          result.byStall[stall].correct += 1;
          result.correct += 1;
        }
        result.total += 1;
      });
    });

    // Mỗi lượt chỉ chơi DUY NHẤT 1 quầy: xác định quầy đang chơi từ bản ghi tiến độ.
    var activeStall = entry.stall && STALLS[entry.stall] ? entry.stall : null;
    if (!activeStall) {
      STALL_KEYS.forEach(function (stall) {
        if (!activeStall && result.byStall[stall].answered > 0) activeStall = stall;
      });
    }
    if (activeStall) {
      result.stall = activeStall;
      result.stallName = stallName(activeStall);
    }

    // Thang điểm chuẩn: mỗi câu đúng +10 điểm, cộng thêm +5 điểm thưởng cho mỗi câu
    // trong chuỗi combo từ 4 câu liên tiếp trở lên (xem recordComboAnswer).
    var comboEntry = readComboStore()[current.id] || {};
    var comboBonus = Number(comboEntry.bonus) || 0;
    result.combo = {
      count: Number(comboEntry.count) || 0,
      best: Number(comboEntry.best) || 0,
      bonus: comboBonus,
      threshold: COMBO_THRESHOLD,
      bonusPoints: COMBO_BONUS
    };
    result.score = result.correct * 10 + comboBonus;
    result.complete = result.total >= PER_STALL;
    if (result.complete && activeStall) {
      result.completed = true;
      result.completedStall = activeStall;
      result.completedStallName = stallName(activeStall);
      result.money = calcEnvelope(result.score, current.difficulty);
    }
    return result;
  }

  function markAnswered(questionId, correct, round) {
    var current = round && round.questions ? round : getRound();
    if (!current || !questionId) return getProgress(current);
    var exists = roundQuestions(current).some(function (question) {
      return question && question.id === questionId;
    });
    if (!exists) return getProgress(current);

    var store = readProgressStore();
    var entry = store.rounds[current.id];
    if (!entry) entry = { answered: {}, startedAt: new Date().toISOString() };
    if (!entry.answered || typeof entry.answered !== 'object') entry.answered = {};
    // Ghi nhận quầy đang chơi (lượt chỉ có 1 quầy).
    var stall = stallOfQuestion(current, questionId);
    if (stall && !entry.stall) entry.stall = stall;
    entry.answered[questionId] = {
      correct: !!correct,
      at: new Date().toISOString()
    };
    entry.updatedAt = new Date().toISOString();
    store.rounds[current.id] = entry;
    writeProgressStore(store);
    return getProgress(current);
  }

  /* ===== CHUỖI TRẢ LỜI ĐÚNG LIÊN TIẾP (COMBO ≥ 4 CÂU) =====
     - Mỗi lượt chơi (roundId) giữ riêng một bộ đếm combo trong localStorage.
     - Trả lời ĐÚNG ngay lần thử ĐẦU TIÊN: count += 1; trả lời SAI: count = 0.
     - Khi count >= 4: cộng thêm +5 điểm thưởng cho mỗi câu (bonus tăng dần). */
  function readComboStore() {
    try {
      var raw = global.localStorage.getItem(COMBO_KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      if (!parsed || typeof parsed !== 'object') parsed = {};
      return parsed;
    } catch (error) {
      return {};
    }
  }

  function writeComboStore(store) {
    try {
      global.localStorage.setItem(COMBO_KEY, JSON.stringify(store));
      return true;
    } catch (error) {
      return false;
    }
  }

  function getCombo(round) {
    var current = round && round.questions ? round : getRound();
    var result = { roundId: null, count: 0, best: 0, bonus: 0, threshold: COMBO_THRESHOLD, bonusPoints: COMBO_BONUS };
    if (!current || !current.id) return result;
    var entry = readComboStore()[current.id] || {};
    result.roundId = current.id;
    result.count = Number(entry.count) || 0;
    result.best = Number(entry.best) || 0;
    result.bonus = Number(entry.bonus) || 0;
    return result;
  }

  function resetCombo(round) {
    var current = round && round.questions ? round : getRound();
    if (!current || !current.id) return getCombo(current);
    var store = readComboStore();
    var entry = store[current.id] || { best: 0, bonus: 0 };
    entry.count = 0;
    store[current.id] = entry;
    writeComboStore(store);
    return getCombo(current);
  }

  /* Ghi nhận một lần trả lời vào chuỗi combo.
     correct : câu trả lời có đúng hay không.
     firstTry: có phải lần thử ĐẦU TIÊN của câu này (không dùng Retry) hay không. */
  function recordComboAnswer(correct, firstTry, round) {
    var current = round && round.questions ? round : getRound();
    var result = { roundId: null, count: 0, best: 0, bonus: 0, bonusAwarded: 0, active: false, threshold: COMBO_THRESHOLD, bonusPoints: COMBO_BONUS };
    if (!current || !current.id) return result;
    var store = readComboStore();
    var entry = store[current.id] || {};
    entry.count = Number(entry.count) || 0;
    entry.best = Number(entry.best) || 0;
    entry.bonus = Number(entry.bonus) || 0;
    if (!correct) {
      entry.count = 0;
    } else if (firstTry !== false) {
      entry.count += 1;
      if (entry.count >= COMBO_THRESHOLD) {
        entry.bonus += COMBO_BONUS;
        result.bonusAwarded = COMBO_BONUS;
      }
      if (entry.count > entry.best) entry.best = entry.count;
    }
    store[current.id] = entry;
    writeComboStore(store);
    result.roundId = current.id;
    result.count = entry.count;
    result.best = entry.best;
    result.bonus = entry.bonus;
    result.active = entry.count >= COMBO_THRESHOLD;
    return result;
  }

  /* Quầy mà học sinh đã hoàn thành trong lượt hiện tại (null nếu chưa xong). */
  function getCompletedStall(round) {
    return getProgress(round).completedStall || null;
  }

  function readRewardStore() {
    try {
      var raw = global.localStorage.getItem(REWARD_KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function writeRewardStore(list) {
    try {
      global.localStorage.setItem(REWARD_KEY, JSON.stringify(list));
      return true;
    } catch (error) {
      return false;
    }
  }

  /* Lưu một lần nhận lì xì vào lịch sử. */
  function addReward(record) {
    var list = readRewardStore();
    var entry = Object.assign({ at: new Date().toISOString() }, record || {});
    list.push(entry);
    writeRewardStore(list);
    return entry;
  }

  function getRewards() {
    return readRewardStore();
  }

  function resetProgress(round) {
    var current = round && round.questions ? round : getRound();
    if (!current || !current.id) return getProgress(current);
    var store = readProgressStore();
    delete store.rounds[current.id];
    writeProgressStore(store);
    var comboStore = readComboStore();
    delete comboStore[current.id];
    writeComboStore(comboStore);
    return getProgress(current);
  }

  function formatSummary(round) {
    if (!round || !round.counts) return '';
    var parts = STALL_KEYS.map(function (stall) {
      return (round.counts[stall] || 0) + ' ' + (STALLS[stall] ? STALLS[stall].name.replace(/^Quầy\s+/, '') : stall);
    });
    return 'Đã rút ' + round.questionCount + ' câu: ' + parts.join(' • ') + '.';
  }

  function savePlayerState(round, extra) {
    var player = readPlayer();
    var merged = Object.assign({}, player, extra || {}, {
      studentName: round.studentName,
      difficulty: round.difficulty,
      difficultyLabel: round.difficultyLabel,
      roundId: round.id,
      questionCount: round.questionCount,
      questionCounts: round.counts,
      questionBank: 'cau-hoi-300.js'
    });
    try {
      global.localStorage.setItem(PLAYER_KEY, JSON.stringify(merged));
    } catch (error) {}
    return merged;
  }

  function clearRound(studentName, difficulty) {
    var store = readStore();
    delete store.rounds[roundKey(studentName, difficulty)];
    writeStore(store);
  }

  function clearAll() {
    try {
      global.localStorage.removeItem(STORAGE_KEY);
    } catch (error) {}
  }

  function stats() {
    var store = readStore();
    var rounds = Object.keys(store.rounds || {});
    var total = 0;
    rounds.forEach(function (key) {
      var round = store.rounds[key];
      if (round && round.questions) {
        STALL_KEYS.forEach(function (stall) {
          total += (round.questions[stall] || []).length;
        });
      }
    });
    var bankCounts = {};
    STALL_KEYS.forEach(function (stall) { bankCounts[stall] = (bank[stall] || []).length; });
    return {
      rounds: rounds.length,
      questions: total,
      bank: bankCounts
    };
  }

  /* ===== HIỆU ỨNG COMBO: HUY HIỆU / PHÁO HOA / TIẾNG NỔ / BẢNG CHÚC MỪNG =====
     Tiện ích UI dùng chung cho trang hội chợ và 3 mini-game. */
  function comboEnsureStyle() {
    var doc = global.document;
    if (!doc || doc.getElementById('comboFxStyle')) return;
    var st = doc.createElement('style');
    st.id = 'comboFxStyle';
    st.textContent =
      '@keyframes comboBannerPop{0%{transform:translateX(-50%) scale(.6);opacity:0}60%{transform:translateX(-50%) scale(1.08)}100%{transform:translateX(-50%) scale(1);opacity:1}}' +
      '@keyframes comboBadgePulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}' +
      '#comboBadge{animation:comboBadgePulse 1.1s ease-in-out infinite}';
    (doc.head || doc.body || doc.documentElement).appendChild(st);
  }

  function comboBadgeNode() {
    var doc = global.document;
    if (!doc) return null;
    var el = doc.getElementById('comboBadge');
    if (!el) {
      el = doc.createElement('div');
      el.id = 'comboBadge';
      el.style.cssText = 'position:fixed;top:64px;right:12px;z-index:100001;display:none;padding:8px 14px;border-radius:12px;border:2px solid #ffd166;background:linear-gradient(135deg,#b5172c,#7a0d1c);color:#ffe08a;font:800 15px/1.2 Arial,sans-serif;box-shadow:0 6px 20px #0009;text-align:center;pointer-events:none';
      (doc.body || doc.documentElement).appendChild(el);
    }
    return el;
  }

  function paintComboBadge() {
    var el = comboBadgeNode();
    if (!el) return;
    var state = getCombo();
    var count = state.count || 0;
    if (count >= 1) {
      el.style.display = 'block';
      el.textContent = '🔥 Chuỗi Combo: ' + count + ' câu liên tiếp!';
      el.style.borderColor = count >= COMBO_THRESHOLD ? '#ffe08a' : '#ffd166';
    } else {
      el.style.display = 'none';
    }
  }

  function comboBannerNode() {
    var doc = global.document;
    if (!doc) return null;
    comboEnsureStyle();
    var el = doc.getElementById('comboBanner');
    if (!el) {
      el = doc.createElement('div');
      el.id = 'comboBanner';
      el.style.cssText = 'position:fixed;top:15%;left:50%;transform:translateX(-50%);z-index:100003;display:none;max-width:min(760px,92vw);padding:16px 26px;border-radius:16px;border:3px solid #ffd166;background:linear-gradient(135deg,rgba(230,57,70,.97),rgba(122,13,28,.97));color:#fff3c4;font:800 20px/1.35 Arial,sans-serif;text-align:center;pointer-events:none;box-shadow:0 14px 44px #000b,0 0 40px rgba(255,180,50,.5)';
      (doc.body || doc.documentElement).appendChild(el);
    }
    return el;
  }

  function comboBanner(text) {
    var el = comboBannerNode();
    if (!el) return;
    el.textContent = text;
    el.style.display = 'block';
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = 'comboBannerPop .5s ease';
    clearTimeout(el.__comboTimer);
    el.__comboTimer = setTimeout(function () { el.style.display = 'none'; }, 4200);
  }

  function comboFireworksCanvas() {
    var doc = global.document;
    if (!doc) return null;
    var cv = doc.getElementById('comboFireworks');
    if (!cv) {
      cv = doc.createElement('canvas');
      cv.id = 'comboFireworks';
      cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:100002;display:none';
      (doc.body || doc.documentElement).appendChild(cv);
    }
    return cv;
  }

  function comboFireworks() {
    var cv = comboFireworksCanvas();
    if (!cv || !global.requestAnimationFrame) return;
    var ctx = cv.getContext('2d');
    var DPR = Math.min(global.devicePixelRatio || 1, 2);
    var W = global.innerWidth, H = global.innerHeight;
    cv.width = Math.round(W * DPR);
    cv.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    cv.style.display = 'block';
    var colors = ['#ffd166', '#ff4fa3', '#2ee6a6', '#38bdf8', '#ffe08a', '#ff8a3d', '#b06bff'];
    var rockets = [];
    var sparks = [];
    for (var i = 0; i < 6; i += 1) {
      rockets.push({
        x: W * (0.15 + Math.random() * 0.7),
        y: H,
        ty: H * (0.14 + Math.random() * 0.34),
        delay: i * 210,
        c: colors[i % colors.length],
        exploded: false
      });
    }
    function explode(x, y, c) {
      var n = 46 + Math.floor(Math.random() * 32);
      for (var k = 0; k < n; k += 1) {
        var a = Math.random() * Math.PI * 2;
        var sp = 1.4 + Math.random() * 4.8;
        sparks.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, c: Math.random() < 0.3 ? '#ffffff' : c, s: 1.6 + Math.random() * 2.4 });
      }
    }
    var start = (global.performance && global.performance.now) ? global.performance.now() : Date.now();
    function frame(now) {
      var t = now - start;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < rockets.length; i += 1) {
        var r = rockets[i];
        if (t < r.delay || r.exploded) continue;
        var p = Math.min(1, (t - r.delay) / 700);
        var y = r.y - (r.y - r.ty) * p;
        ctx.globalAlpha = 1;
        ctx.fillStyle = r.c;
        ctx.beginPath(); ctx.arc(r.x, y, 3, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 0.5;
        ctx.fillRect(r.x - 1.5, y, 3, 16);
        if (p >= 1) { r.exploded = true; explode(r.x, r.ty, r.c); }
      }
      for (var j = sparks.length - 1; j >= 0; j -= 1) {
        var s = sparks[j];
        s.x += s.vx; s.y += s.vy; s.vy += 0.05; s.vx *= 0.99; s.vy *= 0.99;
        s.life -= 0.012;
        if (s.life <= 0) { sparks.splice(j, 1); continue; }
        ctx.globalAlpha = Math.max(0, s.life);
        ctx.fillStyle = s.c;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.s * s.life, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (t < 4600) { global.requestAnimationFrame(frame); }
      else { ctx.clearRect(0, 0, W, H); cv.style.display = 'none'; }
    }
    global.requestAnimationFrame(frame);
  }

  /* Tiếng pháo hoa nổ vui nhộn bằng Web Audio API. */
  function comboBoom() {
    try {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return;
      var c = new AC();
      var now = c.currentTime;
      for (var k = 0; k < 4; k += 1) {
        var at = now + k * 0.28;
        var len = Math.floor(c.sampleRate * 0.5);
        var buf = c.createBuffer(1, len, c.sampleRate);
        var d = buf.getChannelData(0);
        for (var i = 0; i < len; i += 1) {
          var decay = Math.pow(1 - i / len, 2.5);
          d[i] = (Math.random() * 2 - 1) * decay;
        }
        var src = c.createBufferSource(); src.buffer = buf;
        var g = c.createGain();
        g.gain.setValueAtTime(0.0001, at);
        g.gain.exponentialRampToValueAtTime(0.5, at + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, at + 0.5);
        var f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900;
        src.connect(f); f.connect(g); g.connect(c.destination);
        src.start(at); src.stop(at + 0.52);
      }
      [523.25, 659.25, 783.99, 1046.5].forEach(function (freq, idx) {
        var at = now + 0.1 + idx * 0.12;
        var o = c.createOscillator(); o.type = 'triangle'; o.frequency.value = freq;
        var g2 = c.createGain();
        g2.gain.setValueAtTime(0.0001, at);
        g2.gain.exponentialRampToValueAtTime(0.22, at + 0.02);
        g2.gain.exponentialRampToValueAtTime(0.0001, at + 0.45);
        o.connect(g2); g2.connect(c.destination);
        o.start(at); o.stop(at + 0.48);
      });
      setTimeout(function () { try { c.close(); } catch (e) {} }, 2600);
    } catch (error) {}
  }

  function comboCelebrate(count) {
    comboFireworks();
    comboBoom();
    comboBanner('🎆 BÙNG NỔ XUÂN! CHUỖI COMBO ' + (count || 0) + ' CÂU LIÊN TIẾP (+' + COMBO_BONUS + ' ĐIỂM THƯỞNG)!');
  }

  var comboFx = {
    paintBadge: paintComboBadge,
    banner: comboBanner,
    fireworks: comboFireworks,
    boom: comboBoom,
    celebrate: comboCelebrate
  };

  global.CauHoi300 = {
    version: '1.1.0',
    storageKey: STORAGE_KEY,
    playerKey: PLAYER_KEY,
    rewardKey: REWARD_KEY,
    comboKey: COMBO_KEY,
    comboThreshold: COMBO_THRESHOLD,
    comboBonus: COMBO_BONUS,
    stalls: STALLS,
    stallKeys: STALL_KEYS,
    labels: LABELS,
    perStall: PER_STALL,
    roundSize: ROUND_SIZE,
    envelope: ENVELOPE,
    bank: bank,
    createRound: createRound,
    startRound: startRound,
    getRound: getRound,
    getOrCreateRound: getOrCreateRound,
    getAssignedQuestions: getAssignedQuestions,
    getStallQuestions: getStallQuestions,
    getProgress: getProgress,
    getCompletedStall: getCompletedStall,
    markAnswered: markAnswered,
    resetProgress: resetProgress,
    getCombo: getCombo,
    resetCombo: resetCombo,
    recordComboAnswer: recordComboAnswer,
    comboFx: comboFx,
    calcEnvelope: calcEnvelope,
    envelopeTier: envelopeTier,
    formatMoney: formatMoney,
    stallName: stallName,
    addReward: addReward,
    getRewards: getRewards,
    normalizeEssayText: normalizeEssayText,
    gradeEssay: gradeEssay,
    evaluateEssayAnswer: gradeEssay,
    gradeTrueFalse: gradeTrueFalse,
    gradeMatch: gradeMatch,
    gradeFill: gradeFill,
    gradeQuestion: gradeQuestion,
    isInteractiveType: isInteractiveType,
    renderInteractiveAnswer: renderInteractiveAnswer,
    formatSummary: formatSummary,
    savePlayerState: savePlayerState,
    clearRound: clearRound,
    clearAll: clearAll,
    stats: stats
  };
})(window);
