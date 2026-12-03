/* ==========================================================================
   CAU-HOI-300.JS
   Ngân hàng 300 câu hỏi Giáo dục phòng, chống HIV/AIDS
   và tác hại của ma túy học đường dành cho học sinh THCS.
   - duck  : Quầy Đua Vịt   (100 câu: HIV/AIDS, phòng tránh, chống kỳ thị)
   - shoot : Quầy Bắn Bóng  (100 câu: nhận diện ma túy và tác hại)
   - horse : Quầy Đua Ngựa  (100 câu: kỹ năng từ chối và pháp luật)
   Mỗi câu có difficulty: easy / medium / hard (Dễ / Trung bình / Khó).
   type: mcq (trắc nghiệm 3 đáp án) hoặc short (tự luận ngắn, có đáp án mẫu).
   ========================================================================== */
window.CAU_HOI_300 = (function () {
  'use strict';

  // ===== Quầy Đua Vịt: duck =====
  var duck = [
    // ----- DỄ: 34 câu -----
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "HIV là gì?", "options": ["Vi-rút gây suy giảm miễn dịch ở người", "Một loại vi khuẩn gây sốt", "Một loại nấm ngoài da"], "answer": 0, "explanation": "HIV là vi-rút gây suy giảm miễn dịch ở người; vi-rút này tấn công hệ miễn dịch.", "id": "duck-e-01"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "AIDS là gì?", "options": ["Hội chứng suy giảm miễn dịch mắc phải ở giai đoạn muộn", "Một bệnh ngoài da", "Tên một loại thuốc cảm"], "answer": 0, "explanation": "AIDS là hội chứng suy giảm miễn dịch mắc phải, xảy ra khi nhiễm HIV đã lâu và hệ miễn dịch bị tổn thương nặng.", "id": "duck-e-02"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "HIV lây truyền qua mấy con đường chính?", "options": ["3 con đường", "1 con đường", "5 con đường"], "answer": 0, "explanation": "Ba con đường chính là đường tình dục, đường máu và từ mẹ sang con.", "id": "duck-e-03"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Con đường nào có thể lây truyền HIV?", "options": ["Dùng chung bơm kim tiêm", "Dùng chung bát đũa", "Ôm và bắt tay"], "answer": 0, "explanation": "Dùng chung bơm kim tiêm có thể đưa máu nhiễm HIV từ người này sang người khác.", "id": "duck-e-04"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Muỗi đốt có làm lây truyền HIV không?", "options": ["Không", "Có, rất cao", "Chỉ lây khi bị nhiều vết đốt"], "answer": 0, "explanation": "HIV không lây qua muỗi đốt vì vi-rút không sống và nhân lên theo cách đó trong cơ thể muỗi.", "id": "duck-e-05"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Hành vi nào KHÔNG làm lây truyền HIV?", "options": ["Ôm, bắt tay, dùng chung bát đũa", "Dùng chung kim tiêm", "Quan hệ tình dục không an toàn"], "answer": 0, "explanation": "Giao tiếp thông thường như ôm, bắt tay, ăn uống chung không làm lây HIV.", "id": "duck-e-06"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Dùng chung kim tiêm với người khác có nguy cơ gì?", "options": ["Có nguy cơ lây HIV và viêm gan B, C", "Không có nguy cơ nào", "Chỉ bị đau tay"], "answer": 0, "explanation": "Kim tiêm dính máu có thể truyền HIV và các vi-rút viêm gan B, C.", "id": "duck-e-07"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Cách nào giúp giảm nguy cơ lây HIV qua đường máu?", "options": ["Không dùng chung bơm kim tiêm", "Dùng chung dao cạo", "Dùng lại kim đã dùng"], "answer": 0, "explanation": "Không dùng chung bơm kim tiêm, dao cạo, dụng cụ xăm là biện pháp quan trọng.", "id": "duck-e-08"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Mẹ nhiễm HIV có thể lây sang con không?", "options": ["Có, nhưng có thể dự phòng", "Không bao giờ", "Chỉ khi con lớn"], "answer": 0, "explanation": "HIV có thể lây từ mẹ sang con trong thai kỳ, khi sinh hoặc khi cho bú; điều trị dự phòng giúp giảm mạnh nguy cơ.", "id": "duck-e-09"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Người nhiễm HIV có được đi học bình thường không?", "options": ["Có", "Không", "Chỉ học ở nhà"], "answer": 0, "explanation": "Người nhiễm HIV có quyền học tập và không bị phân biệt đối xử.", "id": "duck-e-10"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Thái độ đúng với người nhiễm HIV là gì?", "options": ["Tôn trọng, không kỳ thị", "Xa lánh hoàn toàn", "Nói xấu sau lưng"], "answer": 0, "explanation": "Kỳ thị làm người nhiễm HIV khó tiếp cận điều trị và hòa nhập; cần tôn trọng và hỗ trợ họ.", "id": "duck-e-11"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "HIV có lây qua nước bọt khi nói chuyện không?", "options": ["Không", "Có, rất dễ", "Chỉ khi nói to"], "answer": 0, "explanation": "HIV không lây qua nước bọt trong giao tiếp thông thường.", "id": "duck-e-12"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Dùng chung dao cạo râu có thể có nguy cơ gì?", "options": ["Lây HIV nếu dính máu", "Không có nguy cơ", "Chỉ làm đẹp da"], "answer": 0, "explanation": "Dao cạo có thể gây trầy xước và dính máu, nên không dùng chung.", "id": "duck-e-13"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Xăm hình bằng dụng cụ không tiệt trùng có nguy cơ gì?", "options": ["Lây HIV, viêm gan B và C", "Không ảnh hưởng", "Chỉ gây ngứa"], "answer": 0, "explanation": "Dụng cụ xăm không tiệt trùng có thể truyền vi-rút qua máu.", "id": "duck-e-14"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Hiện nay HIV có chữa khỏi hoàn toàn bằng thuốc không?", "options": ["Chưa có thuốc chữa khỏi hoàn toàn", "Đã chữa khỏi hoàn toàn", "Chỉ cần uống một viên"], "answer": 0, "explanation": "Chưa có thuốc chữa khỏi HIV, nhưng điều trị bằng thuốc kháng vi-rút giúp người bệnh sống khỏe mạnh.", "id": "duck-e-15"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Thuốc ARV có tác dụng gì?", "options": ["Ức chế HIV, giúp hệ miễn dịch hồi phục", "Diệt mọi loại vi khuẩn", "Chữa khỏi hoàn toàn trong một ngày"], "answer": 0, "explanation": "ARV là thuốc kháng vi-rút, giúp kiểm soát HIV và bảo vệ hệ miễn dịch.", "id": "duck-e-16"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Người nhiễm HIV uống ARV đều đặn sẽ thế nào?", "options": ["Kiểm soát được vi-rút và sống khỏe hơn", "Không cần đi khám nữa", "Chắc chắn khỏi bệnh ngay"], "answer": 0, "explanation": "Tuân thủ điều trị giúp giảm lượng vi-rút, phòng biến chứng và kéo dài cuộc sống khỏe mạnh.", "id": "duck-e-17"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Xét nghiệm HIV nên được thực hiện ở đâu?", "options": ["Cơ sở y tế có tư vấn xét nghiệm HIV", "Quán cà phê", "Trên mạng xã hội"], "answer": 0, "explanation": "Xét nghiệm cần do cơ sở y tế có chuyên môn thực hiện, kèm tư vấn trước và sau xét nghiệm.", "id": "duck-e-18"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Kết quả xét nghiệm HIV của một người cần được xử lý thế nào?", "options": ["Bảo mật theo quy định", "Công khai cho cả trường", "Đăng lên mạng"], "answer": 0, "explanation": "Thông tin về tình trạng nhiễm HIV là thông tin y tế riêng tư, cần được giữ bí mật.", "id": "duck-e-19"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Để phòng lây HIV từ mẹ sang con, mẹ nên làm gì?", "options": ["Khám thai và điều trị theo hướng dẫn", "Không đi khám", "Tự uống thuốc bừa bãi"], "answer": 0, "explanation": "Khám thai sớm, xét nghiệm và điều trị dự phòng giúp giảm nguy cơ lây sang con.", "id": "duck-e-20"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Khi nhìn thấy bơm kim tiêm bẩn ở sân trường, em nên làm gì?", "options": ["Báo người lớn để xử lý an toàn", "Nhặt bằng tay trần", "Đá qua một bên"], "answer": 0, "explanation": "Không chạm tay trần vào vật sắc nhọn có thể dính máu; cần báo người lớn xử lý đúng cách.", "id": "duck-e-21"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "HIV có lây khi dùng chung nhà vệ sinh không?", "options": ["Không", "Có", "Chỉ khi nhà vệ sinh bẩn"], "answer": 0, "explanation": "HIV không lây qua việc dùng chung nhà vệ sinh.", "id": "duck-e-22"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "HIV có lây khi bơi chung hồ bơi không?", "options": ["Không", "Có", "Chỉ khi nước lạnh"], "answer": 0, "explanation": "HIV không lây qua nước hồ bơi hoặc tiếp xúc thông thường với nước.", "id": "duck-e-23"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Bao cao su được sử dụng đúng cách có tác dụng gì?", "options": ["Giảm nguy cơ lây HIV và các bệnh lây qua đường tình dục", "Chữa khỏi HIV", "Thay thế hoàn toàn xét nghiệm"], "answer": 0, "explanation": "Bao cao su đúng cách giảm nguy cơ lây HIV và các bệnh lây truyền qua đường tình dục.", "id": "duck-e-24"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Người nhiễm HIV bị kỳ thị có thể gặp khó khăn gì?", "options": ["Khó tiếp cận điều trị và hòa nhập", "Không bao giờ bị ảnh hưởng", "Được mọi người giúp đỡ hơn"], "answer": 0, "explanation": "Kỳ thị khiến người bệnh giấu bệnh, chậm điều trị và dễ bị tổn thương tinh thần.", "id": "duck-e-25"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Câu nói nào đúng về HIV?", "options": ["HIV không lây qua giao tiếp thông thường", "HIV lây qua mọi tiếp xúc", "HIV chỉ lây ở người lớn"], "answer": 0, "explanation": "HIV không lây qua ôm, bắt tay, ăn uống chung hay giao tiếp thông thường.", "id": "duck-e-26"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Việc nào thể hiện sự tôn trọng người nhiễm HIV?", "options": ["Học tập, sinh hoạt và chơi cùng bạn như bình thường", "Tránh ngồi cùng bàn", "Lan truyền tin đồn"], "answer": 0, "explanation": "Tôn trọng và đối xử bình đẳng giúp người nhiễm HIV hòa nhập.", "id": "duck-e-27"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Thông tin nào KHÔNG đúng về HIV?", "options": ["HIV lây qua muỗi đốt", "HIV lây qua đường máu", "HIV có thể lây từ mẹ sang con"], "answer": 0, "explanation": "Muỗi đốt không làm lây HIV; đây là hiểu lầm thường gặp.", "id": "duck-e-28"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Người nhiễm HIV cần làm gì để bảo vệ sức khỏe?", "options": ["Điều trị đều đặn và khám sức khỏe định kỳ", "Uống thuốc khi nhớ", "Tự ngừng thuốc khi thấy khỏe"], "answer": 0, "explanation": "Điều trị liên tục và khám định kỳ giúp kiểm soát HIV hiệu quả.", "id": "duck-e-29"},
    {"stall": "duck", "difficulty": "easy", "type": "mcq", "question": "Khi tư vấn cho bạn về HIV, cách nói nào phù hợp?", "options": ["Cung cấp thông tin đúng, tôn trọng và giữ bí mật", "Đùa cợt về bệnh", "Khẳng định bạn chắc chắn bị bệnh"], "answer": 0, "explanation": "Tư vấn cần dựa trên thông tin chính xác, tôn trọng và bảo mật.", "id": "duck-e-30"},
    {"stall": "duck", "difficulty": "easy", "type": "short", "question": "Kể tên ba con đường lây truyền HIV.", "sampleAnswer": "Đường tình dục, đường máu và từ mẹ sang con.", "explanation": "Ba con đường chính là tình dục không an toàn, tiếp xúc với máu nhiễm HIV và lây từ mẹ sang con.", "id": "duck-e-31"},
    {"stall": "duck", "difficulty": "easy", "type": "short", "question": "Nêu hai việc em nên làm để phòng lây HIV qua đường máu.", "sampleAnswer": "Không dùng chung bơm kim tiêm; không dùng chung dao cạo hoặc dụng cụ xăm chưa tiệt trùng.", "explanation": "Không dùng chung vật sắc nhọn có thể dính máu và xử lý an toàn khi có vật bẩn.", "id": "duck-e-32"},
    {"stall": "duck", "difficulty": "easy", "type": "short", "question": "Vì sao chúng ta không nên kỳ thị người nhiễm HIV?", "sampleAnswer": "Vì HIV không lây qua giao tiếp thông thường; kỳ thị khiến họ khó điều trị và hòa nhập.", "explanation": "Tôn trọng giúp người nhiễm HIV tiếp cận điều trị, bảo vệ sức khỏe và giảm lây truyền trong cộng đồng.", "id": "duck-e-33"},
    {"stall": "duck", "difficulty": "easy", "type": "short", "question": "Xét nghiệm HIV có cần công khai với mọi người không? Vì sao?", "sampleAnswer": "Không. Kết quả xét nghiệm là thông tin y tế riêng tư, cần được bảo mật.", "explanation": "Bảo mật giúp người được xét nghiệm yên tâm và tránh bị phân biệt đối xử.", "id": "duck-e-34"},
    // ----- TRUNG BÌNH: 33 câu -----
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "“Thời kỳ cửa sổ” trong xét nghiệm HIV là gì?", "options": ["Giai đoạn sau khi nhiễm nhưng xét nghiệm có thể chưa phát hiện được", "Thời gian HIV sống ngoài không khí", "Thời gian thuốc ARV hết hạn"], "answer": 0, "explanation": "Trong thời kỳ cửa sổ, người nhiễm đã có thể lây cho người khác nhưng xét nghiệm có thể còn âm tính.", "id": "duck-m-01"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Vì sao người nhiễm HIV cần điều trị ARV sớm?", "options": ["Để bảo vệ hệ miễn dịch và giảm nguy cơ lây truyền", "Để khỏi bệnh ngay lập tức", "Để không cần xét nghiệm nữa"], "answer": 0, "explanation": "Điều trị sớm giúp kiểm soát vi-rút, giảm biến chứng và giảm lây truyền.", "id": "duck-m-02"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "PEP là biện pháp gì?", "options": ["Dự phòng sau phơi nhiễm HIV bằng thuốc kháng vi-rút", "Vắc-xin phòng HIV", "Thuốc chữa cảm cúm"], "answer": 0, "explanation": "PEP là thuốc dự phòng sau khi có nguy cơ phơi nhiễm, cần được bác sĩ chỉ định và dùng càng sớm càng tốt.", "id": "duck-m-03"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "PEP cần được bắt đầu trong khoảng thời gian nào để hiệu quả nhất?", "options": ["Càng sớm càng tốt, tốt nhất trong 72 giờ đầu", "Sau một tháng", "Sau một năm"], "answer": 0, "explanation": "PEP hiệu quả nhất khi bắt đầu sớm, trong vòng 72 giờ sau phơi nhiễm và theo chỉ định của bác sĩ.", "id": "duck-m-04"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "PrEP là gì?", "options": ["Thuốc dự phòng trước phơi nhiễm HIV", "Thuốc chữa AIDS", "Một loại vắc-xin"], "answer": 0, "explanation": "PrEP là biện pháp dùng thuốc kháng vi-rút để dự phòng trước khi có nguy cơ phơi nhiễm, theo hướng dẫn y tế.", "id": "duck-m-05"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Người có virus trong máu ở mức không phát hiện được có nguy cơ lây HIV qua đường tình dục thế nào?", "options": ["Nguy cơ lây truyền rất thấp, gần như bằng không nếu điều trị ổn định", "Luôn lây rất cao", "Chắc chắn không bao giờ lây bệnh nào"], "answer": 0, "explanation": "Khi điều trị ARV ổn định và tải lượng vi-rút dưới ngưỡng phát hiện, nguy cơ lây truyền qua đường tình dục rất thấp.", "id": "duck-m-06"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Bệnh lây truyền qua đường tình dục khác có thể làm gì?", "options": ["Tăng nguy cơ lây nhiễm HIV", "Bảo vệ khỏi HIV", "Không liên quan đến HIV"], "answer": 0, "explanation": "Các bệnh lây truyền qua đường tình dục có thể làm tổn thương niêm mạc và tăng nguy cơ lây HIV.", "id": "duck-m-07"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Kim tiêm dùng chung nguy hiểm vì sao?", "options": ["Có thể truyền máu chứa HIV, viêm gan B, C", "Chỉ làm kim bị gỉ", "Không ảnh hưởng sức khỏe"], "answer": 0, "explanation": "Máu còn trong kim có thể mang vi-rút và đi thẳng vào cơ thể người khác.", "id": "duck-m-08"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Người nhiễm HIV bị phân biệt đối xử trong học tập là hành vi gì?", "options": ["Sai trái, xâm phạm quyền học tập", "Bình thường", "Được pháp luật khuyến khích"], "answer": 0, "explanation": "Phân biệt đối xử với người nhiễm HIV là hành vi không đúng và bị pháp luật nghiêm cấm.", "id": "duck-m-09"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Thông tin về người nhiễm HIV nên được chia sẻ thế nào?", "options": ["Chỉ chia sẻ khi cần thiết và đúng quy định, bảo đảm bí mật", "Công khai cho tất cả mọi người", "Đăng lên nhóm lớp"], "answer": 0, "explanation": "Cần tôn trọng quyền riêng tư và quy định về bảo mật thông tin y tế.", "id": "duck-m-10"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Khi bạn học nói mình nhiễm HIV, em nên làm gì?", "options": ["Giữ bí mật, tôn trọng và khuyến khích bạn điều trị", "Kể cho cả lớp", "Tránh ngồi cạnh bạn"], "answer": 0, "explanation": "Giữ bí mật và hỗ trợ tinh thần giúp bạn tự tin điều trị, hòa nhập.", "id": "duck-m-11"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Việc nào giúp giảm lây HIV từ mẹ sang con?", "options": ["Xét nghiệm HIV khi mang thai và điều trị dự phòng", "Không cho trẻ đi khám", "Tự dùng thuốc nam"], "answer": 0, "explanation": "Xét nghiệm sớm, điều trị ARV và chăm sóc đúng cách giúp giảm mạnh nguy cơ lây sang con.", "id": "duck-m-12"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Tải lượng vi-rút là gì?", "options": ["Lượng vi-rút HIV đo được trong máu", "Lượng đường trong máu", "Số lần uống thuốc mỗi ngày"], "answer": 0, "explanation": "Tải lượng vi-rút cho biết mức độ HIV trong máu và hiệu quả điều trị.", "id": "duck-m-13"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Cách nào KHÔNG làm lây HIV?", "options": ["Dùng chung cốc nước", "Dùng chung kim tiêm", "Truyền máu không sàng lọc"], "answer": 0, "explanation": "Dùng chung cốc nước không làm lây HIV vì HIV không lây qua nước bọt thông thường.", "id": "duck-m-14"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Truyền máu an toàn cần điều gì?", "options": ["Máu được sàng lọc HIV và các bệnh truyền nhiễm", "Chỉ cần người cho khỏe mạnh bên ngoài", "Không cần xét nghiệm"], "answer": 0, "explanation": "Máu phải được sàng lọc trước khi truyền để phòng HIV và các bệnh khác.", "id": "duck-m-15"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Khi bị kim tiêm đâm, em nên làm gì trước tiên?", "options": ["Rửa vết thương và báo người lớn, đến cơ sở y tế ngay", "Giấu đi không nói", "Dùng tay nặn máu bừa bãi"], "answer": 0, "explanation": "Cần xử lý vết thương, báo người lớn và đến cơ sở y tế để được đánh giá, dự phòng kịp thời.", "id": "duck-m-16"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Vì sao không nên dùng chung bàn chải đánh răng?", "options": ["Có thể dính máu từ nướu và lây vi-rút", "Vì bàn chải mau hỏng", "Vì không hợp vệ sinh thẩm mỹ"], "answer": 0, "explanation": "Bàn chải có thể dính máu khi chảy máu nướu, nên không dùng chung.", "id": "duck-m-17"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Điều nào đúng về xét nghiệm HIV?", "options": ["Cần tự nguyện, tư vấn và bảo mật", "Bắt buộc công khai cho mọi người", "Có thể mua que thử trôi nổi tùy ý"], "answer": 0, "explanation": "Xét nghiệm HIV cần tự nguyện, có tư vấn và bảo mật theo quy định.", "id": "duck-m-18"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Hành vi nào làm tăng nguy cơ lây HIV?", "options": ["Quan hệ tình dục không an toàn", "Đeo khẩu trang", "Rửa tay thường xuyên"], "answer": 0, "explanation": "Quan hệ tình dục không an toàn là một trong những đường lây chính.", "id": "duck-m-19"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Người nhiễm HIV nên được đối xử thế nào ở trường?", "options": ["Bình đẳng, tôn trọng và hỗ trợ", "Cấm tham gia hoạt động", "Tách riêng khỏi bạn bè"], "answer": 0, "explanation": "Trường học cần bảo đảm môi trường an toàn, không kỳ thị cho mọi học sinh.", "id": "duck-m-20"},
    {"stall": "duck", "difficulty": "medium", "type": "mcq", "question": "Vì sao cần giáo dục phòng chống HIV cho học sinh?", "options": ["Để hiểu đúng, biết phòng tránh và không kỳ thị", "Để học sinh sợ hãi", "Để tăng tin đồn"], "answer": 0, "explanation": "Giáo dục giúp học sinh có kiến thức đúng, kỹ năng phòng tránh và thái độ tôn trọng.", "id": "duck-m-21"},
    {"stall": "duck", "difficulty": "medium", "type": "short", "question": "Nêu hai biện pháp phòng lây HIV qua đường tình dục.", "sampleAnswer": "Quan hệ tình dục an toàn; sử dụng bao cao su đúng cách và khám sức khỏe định kỳ.", "explanation": "Cần giáo dục giới tính, quan hệ an toàn và sử dụng bao cao su đúng cách.", "id": "duck-m-22"},
    {"stall": "duck", "difficulty": "medium", "type": "short", "question": "Vì sao cần điều trị ARV đều đặn?", "sampleAnswer": "Để kiểm soát HIV, bảo vệ hệ miễn dịch và giảm nguy cơ lây cho người khác.", "explanation": "Tuân thủ ARV giúp giảm tải lượng vi-rút, phòng biến chứng và giảm lây truyền.", "id": "duck-m-23"},
    {"stall": "duck", "difficulty": "medium", "type": "short", "question": "Em sẽ làm gì nếu biết một bạn bị kim tiêm bẩn đâm vào tay?", "sampleAnswer": "Báo ngay cho thầy cô hoặc người lớn, đưa bạn đến cơ sở y tế để được xử lý và tư vấn kịp thời.", "explanation": "Cần xử lý vết thương, báo người lớn và đến cơ sở y tế trong thời gian sớm nhất.", "id": "duck-m-24"},
    {"stall": "duck", "difficulty": "medium", "type": "short", "question": "Hãy nêu một việc em có thể làm để chống kỳ thị HIV trong lớp.", "sampleAnswer": "Tuyên truyền thông tin đúng, không trêu chọc và chơi cùng bạn như bình thường.", "explanation": "Chống kỳ thị bằng lời nói và hành động tôn trọng, đồng thời sửa những hiểu lầm.", "id": "duck-m-25"},
    {"stall": "duck", "difficulty": "medium", "type": "short", "question": "Phân biệt “nhiễm HIV” và “AIDS”.", "sampleAnswer": "Nhiễm HIV là có vi-rút trong cơ thể; AIDS là giai đoạn muộn khi hệ miễn dịch suy giảm nặng.", "explanation": "Không phải người nhiễm HIV nào cũng chuyển ngay sang AIDS, nhất là khi được điều trị.", "id": "duck-m-26"},
    {"stall": "duck", "difficulty": "medium", "type": "short", "question": "Nêu hai đối tượng cần được tư vấn xét nghiệm HIV.", "sampleAnswer": "Người có hành vi nguy cơ như quan hệ tình dục không an toàn hoặc dùng chung kim tiêm; phụ nữ mang thai cần xét nghiệm theo hướng dẫn.", "explanation": "Tư vấn xét nghiệm giúp phát hiện sớm và điều trị kịp thời.", "id": "duck-m-27"},
    {"stall": "duck", "difficulty": "medium", "type": "short", "question": "Khi nói chuyện với người nhiễm HIV, em nên tránh từ ngữ nào?", "sampleAnswer": "Tránh các từ miệt thị như “bệnh nhân AIDS”, “người bị HIV” với ý xúc phạm; nên nói “người nhiễm HIV”.", "explanation": "Dùng ngôn từ tôn trọng giúp giảm kỳ thị và bảo vệ phẩm giá người bệnh.", "id": "duck-m-28"},
    {"stall": "duck", "difficulty": "medium", "type": "short", "question": "Vì sao không nên tin vào lời đồn “muỗi đốt lây HIV”?", "sampleAnswer": "Vì HIV không lây qua muỗi đốt; cần dựa vào thông tin y khoa chính xác.", "explanation": "Hiểu đúng về đường lây giúp phòng bệnh đúng và tránh kỳ thị vô căn cứ.", "id": "duck-m-29"},
    {"stall": "duck", "difficulty": "medium", "type": "short", "question": "Nêu một quyền của người nhiễm HIV.", "sampleAnswer": "Quyền được giữ bí mật thông tin về tình trạng nhiễm HIV và được điều trị, học tập, hòa nhập.", "explanation": "Pháp luật bảo vệ quyền riêng tư và chống phân biệt đối xử với người nhiễm HIV.", "id": "duck-m-30"},
    {"stall": "duck", "difficulty": "medium", "type": "short", "question": "Nêu một việc không nên làm khi chăm sóc người nhiễm HIV.", "sampleAnswer": "Không kỳ thị, không công khai bệnh trạng khi chưa được đồng ý và không tự ý ngừng thuốc của họ.", "explanation": "Chăm sóc đúng cách là tôn trọng, bảo mật và hỗ trợ điều trị.", "id": "duck-m-31"},
    {"stall": "duck", "difficulty": "medium", "type": "short", "question": "Vì sao người nhiễm HIV cần khám sức khỏe định kỳ?", "sampleAnswer": "Để theo dõi tải lượng vi-rút, chức năng miễn dịch và phát hiện biến chứng sớm.", "explanation": "Khám định kỳ giúp đánh giá hiệu quả điều trị và điều chỉnh kịp thời.", "id": "duck-m-32"},
    {"stall": "duck", "difficulty": "medium", "type": "short", "question": "Nêu một cách truyền thông đúng về HIV cho bạn bè.", "sampleAnswer": "Chia sẻ thông tin chính xác từ cơ sở y tế, nhấn mạnh HIV không lây qua giao tiếp thông thường.", "explanation": "Truyền thông đúng giúp giảm sợ hãi và kỳ thị.", "id": "duck-m-33"},
    // ----- KHÓ: 33 câu -----
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Một người có kết quả xét nghiệm HIV âm tính ngay sau hành vi nguy cơ. Kết luận nào đúng?", "options": ["Cần xét nghiệm lại sau thời kỳ cửa sổ theo hướng dẫn", "Chắc chắn không nhiễm HIV", "Phải cách ly ngay"], "answer": 0, "explanation": "Trong thời kỳ cửa sổ, xét nghiệm có thể âm tính dù đã nhiễm; cần xét nghiệm lại theo hướng dẫn.", "id": "duck-h-01"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Bạn bị kim tiêm nghi dính máu đâm vào tay. Việc nào cần ưu tiên?", "options": ["Rửa vết thương, báo người lớn và đến cơ sở y tế trong 72 giờ", "Đợi vài tuần rồi mới đi khám", "Tự uống thuốc kháng sinh bừa bãi"], "answer": 0, "explanation": "Cần xử lý sớm và đánh giá dự phòng sau phơi nhiễm (PEP) trong khung thời gian hiệu quả.", "id": "duck-h-02"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Vì sao “U = U” là thông điệp quan trọng?", "options": ["Điều trị đạt tải lượng vi-rút không phát hiện giúp giảm mạnh nguy cơ lây qua tình dục", "U là tên một loại thuốc", "U có nghĩa là khỏi bệnh hoàn toàn"], "answer": 0, "explanation": "U=U viết tắt của “Undetectable = Untransmittable”: không phát hiện được thì không lây truyền qua đường tình dục.", "id": "duck-h-03"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Một học sinh bị bạn bè xa lánh vì bố mẹ nhiễm HIV. Cách xử lý đúng là gì?", "options": ["Giải thích HIV không lây qua sinh hoạt thông thường và bảo vệ bạn khỏi kỳ thị", "Cùng xa lánh bạn", "Đăng thông tin lên mạng"], "answer": 0, "explanation": "Cần chống kỳ thị, bảo vệ quyền riêng tư và giúp bạn hòa nhập.", "id": "duck-h-04"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Người nhiễm HIV có nghĩa vụ gì với cộng đồng?", "options": ["Bảo vệ người khác khỏi nguy cơ lây nhiễm và tuân thủ điều trị", "Công khai bệnh cho mọi người", "Không được đi làm"], "answer": 0, "explanation": "Người nhiễm HIV có quyền và nghĩa vụ thực hiện các biện pháp bảo vệ bản thân, gia đình và cộng đồng.", "id": "duck-h-05"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Việc công khai tình trạng nhiễm HIV của người khác khi chưa được đồng ý có thể gây hậu quả gì?", "options": ["Xâm phạm quyền riêng tư và gây kỳ thị", "Không ảnh hưởng gì", "Giúp người bệnh nổi tiếng"], "answer": 0, "explanation": "Công khai trái phép có thể vi phạm quyền riêng tư và gây tổn hại tâm lý, xã hội.", "id": "duck-h-06"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Một người sợ xét nghiệm HIV vì sợ bị phân biệt đối xử. Em nên khuyên gì?", "options": ["Tìm cơ sở y tế uy tín, được tư vấn và bảo mật thông tin", "Không cần xét nghiệm", "Tự mua thuốc uống"], "answer": 0, "explanation": "Xét nghiệm tại cơ sở uy tín có tư vấn, bảo mật giúp giảm lo lắng và tiếp cận điều trị.", "id": "duck-h-07"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Điều nào đúng về quan hệ giữa HIV và các bệnh lây truyền qua đường tình dục?", "options": ["Mắc bệnh lây truyền qua đường tình dục làm tăng nguy cơ lây HIV", "Các bệnh này bảo vệ khỏi HIV", "Không có mối liên quan"], "answer": 0, "explanation": "Tổn thương niêm mạc do bệnh lây truyền qua đường tình dục tạo điều kiện cho HIV xâm nhập.", "id": "duck-h-08"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Một phụ nữ mang thai nhiễm HIV nên làm gì để bảo vệ con?", "options": ["Khám thai, điều trị ARV và làm theo hướng dẫn chăm sóc", "Không cho con bú vĩnh viễn dù chưa tư vấn", "Giấu bệnh với bác sĩ"], "answer": 0, "explanation": "Điều trị và tư vấn đúng giúp giảm lây từ mẹ sang con; cần hỏi bác sĩ về cách nuôi dưỡng phù hợp.", "id": "duck-h-09"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Tại sao cần xét nghiệm HIV cho phụ nữ mang thai?", "options": ["Để dự phòng lây truyền từ mẹ sang con", "Để cấm sinh con", "Để công khai với cộng đồng"], "answer": 0, "explanation": "Xét nghiệm giúp can thiệp dự phòng sớm và bảo vệ sức khỏe mẹ, con.", "id": "duck-h-10"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Hành vi nào là kỳ thị HIV?", "options": ["Từ chối cho học sinh nhiễm HIV tham gia lớp học", "Hỏi thăm sức khỏe một cách tôn trọng", "Tuân thủ bảo mật thông tin"], "answer": 0, "explanation": "Từ chối quyền học tập vì nhiễm HIV là phân biệt đối xử.", "id": "duck-h-11"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Khi một người nhiễm HIV bị sốt kéo dài, nên làm gì?", "options": ["Đưa đến cơ sở y tế để khám, không tự ý dùng thuốc", "Cách ly người đó", "Cho uống thuốc của người khác"], "answer": 0, "explanation": "Người nhiễm HIV cần được khám và điều trị đúng; không tự ý dùng thuốc.", "id": "duck-h-12"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Chọn câu đúng nhất về phòng lây HIV qua đường máu trong trường học.", "options": ["Không dùng chung vật sắc nhọn, xử lý vết thương và báo người lớn khi có máu", "Chỉ cần rửa tay bằng nước", "Không cần quan tâm vì HIV không lây qua máu"], "answer": 0, "explanation": "Cần phòng ngừa phơi nhiễm với máu và xử lý an toàn vật sắc nhọn.", "id": "duck-h-13"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Một bạn nói: “Người nhiễm HIV không được chơi thể thao”. Câu này đúng hay sai?", "options": ["Sai, vì HIV không lây qua sinh hoạt, thể thao thông thường", "Đúng, vì rất nguy hiểm", "Đúng, vì pháp luật cấm"], "answer": 0, "explanation": "Người nhiễm HIV có thể tham gia thể thao, học tập và sinh hoạt bình thường.", "id": "duck-h-14"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Điều nào cần lưu ý khi sơ cứu người chảy máu?", "options": ["Dùng găng tay hoặc túi ni-lông để tránh tiếp xúc trực tiếp với máu", "Dùng tay trần lau máu", "Không cần bảo vệ"], "answer": 0, "explanation": "Cần bảo vệ bản thân khỏi tiếp xúc với máu và xử lý theo quy trình an toàn.", "id": "duck-h-15"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Tư vấn trước xét nghiệm HIV nhằm mục đích gì?", "options": ["Cung cấp thông tin, đánh giá nguy cơ và chuẩn bị tâm lý", "Công khai kết quả cho cộng đồng", "Bắt buộc cách ly"], "answer": 0, "explanation": "Tư vấn giúp người xét nghiệm hiểu rõ lợi ích, quy trình và quyền riêng tư.", "id": "duck-h-16"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Nếu kết quả xét nghiệm HIV dương tính, người bệnh nên làm gì?", "options": ["Đến cơ sở y tế để được tư vấn và điều trị ARV", "Tự mua thuốc nam", "Giấu bệnh và không đi khám"], "answer": 0, "explanation": "Cần được tư vấn, điều trị sớm và theo dõi sức khỏe định kỳ.", "id": "duck-h-17"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Câu nào phù hợp khi nói về người nhiễm HIV?", "options": ["“Bạn ấy là người nhiễm HIV và vẫn có thể học tập, sinh hoạt bình thường”", "“Bạn ấy là người bệnh nguy hiểm, phải tránh xa”", "“Bạn ấy chắc chắn sắp chết”"], "answer": 0, "explanation": "Dùng ngôn từ tôn trọng, tránh miệt thị và hiểu đúng về khả năng hòa nhập.", "id": "duck-h-18"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Điều nào đúng về mối quan hệ giữa HIV và pháp luật Việt Nam?", "options": ["Nghiêm cấm phân biệt đối xử với người nhiễm HIV", "Cho phép công khai bệnh trạng tùy ý", "Cấm người nhiễm HIV đi học"], "answer": 0, "explanation": "Pháp luật Việt Nam nghiêm cấm phân biệt đối xử và bảo vệ quyền của người nhiễm HIV.", "id": "duck-h-19"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Một người nhiễm HIV muốn kết hôn. Lời khuyên nào phù hợp?", "options": ["Tư vấn y tế, điều trị ổn định và thực hiện biện pháp bảo vệ bạn tình", "Cấm kết hôn", "Không cần nói gì với bạn tình"], "answer": 0, "explanation": "Cần tư vấn, điều trị và bảo vệ bạn tình theo hướng dẫn y tế.", "id": "duck-h-20"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Vì sao cần chống kỳ thị để phòng chống HIV hiệu quả?", "options": ["Vì kỳ thị khiến người có nguy cơ trốn xét nghiệm, chậm điều trị và dễ lây hơn", "Vì kỳ thị giúp mọi người sợ và tránh bệnh", "Vì kỳ thị làm bệnh tự khỏi"], "answer": 0, "explanation": "Kỳ thị cản trở tiếp cận dịch vụ, làm dịch khó kiểm soát hơn.", "id": "duck-h-21"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Việc nào là hành vi đúng khi phát hiện bạn có dấu hiệu bị bạo lực vì HIV?", "options": ["Báo người lớn đáng tin cậy và hỗ trợ bạn tìm trợ giúp", "Quay video đăng mạng", "Cười cợt"], "answer": 0, "explanation": "Cần bảo vệ nạn nhân, báo người lớn và tìm hỗ trợ phù hợp.", "id": "duck-h-22"},
    {"stall": "duck", "difficulty": "hard", "type": "mcq", "question": "Chọn câu đúng về nguy cơ lây HIV trong lớp học thông thường.", "options": ["Nguy cơ không đáng kể nếu không có tiếp xúc với máu", "Nguy cơ rất cao khi ngồi gần", "Phải cách ly học sinh nhiễm HIV"], "answer": 0, "explanation": "Sinh hoạt lớp học thông thường không làm lây HIV.", "id": "duck-h-23"},
    {"stall": "duck", "difficulty": "hard", "type": "short", "question": "Một bạn bị kim tiêm bẩn đâm vào tay và đang hoảng loạn. Em sẽ xử lý thế nào?", "sampleAnswer": "Trấn an bạn, rửa vết thương bằng nước sạch và xà phòng, báo ngay thầy cô hoặc người lớn để đưa bạn đến cơ sở y tế trong thời gian sớm nhất.", "explanation": "Cần xử lý vết thương, báo người lớn và đánh giá dự phòng sau phơi nhiễm càng sớm càng tốt.", "id": "duck-h-24"},
    {"stall": "duck", "difficulty": "hard", "type": "short", "question": "Giải thích ngắn gọn thông điệp “Không phát hiện được = Không lây truyền”.", "sampleAnswer": "Khi điều trị HIV đạt tải lượng vi-rút dưới ngưỡng phát hiện, nguy cơ lây truyền qua đường tình dục rất thấp.", "explanation": "Đây là cơ sở khoa học để người nhiễm HIV sống khỏe mạnh và không bị kỳ thị.", "id": "duck-h-25"},
    {"stall": "duck", "difficulty": "hard", "type": "short", "question": "Em sẽ phản ứng thế nào nếu nghe bạn nói: “Người nhiễm HIV không nên đến trường”?", "sampleAnswer": "Giải thích rằng HIV không lây qua sinh hoạt thông thường, mọi người có quyền học tập và không nên kỳ thị.", "explanation": "Cần dùng thông tin đúng để phản bác định kiến và bảo vệ quyền học tập.", "id": "duck-h-26"},
    {"stall": "duck", "difficulty": "hard", "type": "short", "question": "Nêu hai việc cần làm khi chăm sóc vết thương có máu của người khác.", "sampleAnswer": "Đeo găng tay hoặc dùng vật che chắn; rửa tay và xử lý vật dính máu đúng cách.", "explanation": "Bảo vệ bản thân khỏi tiếp xúc trực tiếp với máu và thực hiện vệ sinh an toàn.", "id": "duck-h-27"},
    {"stall": "duck", "difficulty": "hard", "type": "short", "question": "Một người nhiễm HIV bị bạn bè xa lánh. Em sẽ làm gì để giúp?", "sampleAnswer": "Chủ động chơi cùng, giữ bí mật và giải thích cho các bạn hiểu HIV không lây qua giao tiếp thông thường.", "explanation": "Sự hỗ trợ của bạn bè giúp giảm kỳ thị và giúp người nhiễm HIV hòa nhập.", "id": "duck-h-28"},
    {"stall": "duck", "difficulty": "hard", "type": "short", "question": "Vì sao cần bảo mật kết quả xét nghiệm HIV?", "sampleAnswer": "Vì đó là thông tin y tế riêng tư; công khai có thể gây kỳ thị, ảnh hưởng học tập, việc làm và tâm lý.", "explanation": "Bảo mật giúp người bệnh yên tâm điều trị và bảo vệ quyền riêng tư.", "id": "duck-h-29"},
    {"stall": "duck", "difficulty": "hard", "type": "short", "question": "Nêu một điểm khác nhau giữa HIV và AIDS.", "sampleAnswer": "HIV là vi-rút gây nhiễm; AIDS là giai đoạn muộn khi hệ miễn dịch suy giảm nặng do nhiễm HIV.", "explanation": "Không phải người nhiễm HIV nào cũng mắc AIDS nếu được điều trị tốt.", "id": "duck-h-30"},
    {"stall": "duck", "difficulty": "hard", "type": "short", "question": "Một bạn lo lắng vì bố mẹ nhiễm HIV. Em nên khuyên bạn thế nào?", "sampleAnswer": "Khuyên bạn bình tĩnh, tìm người lớn tin cậy và cơ sở y tế để được tư vấn; HIV không lây qua sinh hoạt thông thường.", "explanation": "Cần hỗ trợ tinh thần, cung cấp thông tin đúng và khuyến khích tìm trợ giúp chuyên môn.", "id": "duck-h-31"},
    {"stall": "duck", "difficulty": "hard", "type": "short", "question": "Nêu một hành vi có thể làm tăng nguy cơ lây HIV và cách phòng tránh.", "sampleAnswer": "Dùng chung kim tiêm làm tăng nguy cơ; phòng tránh bằng cách dùng bơm kim tiêm riêng, không dùng chung.", "explanation": "Không dùng chung vật sắc nhọn và xử lý an toàn là biện pháp quan trọng.", "id": "duck-h-32"},
    {"stall": "duck", "difficulty": "hard", "type": "short", "question": "Vì sao giáo dục giới tính đúng đắn lại góp phần phòng chống HIV?", "sampleAnswer": "Vì giúp học sinh hiểu về cơ thể, quan hệ an toàn, biết từ chối và tìm trợ giúp khi cần.", "explanation": "Kiến thức đúng giúp giảm hành vi nguy cơ và tăng kỹ năng tự bảo vệ.", "id": "duck-h-33"},
  ];

  // ===== Quầy Bắn Bóng: shoot =====
  var shoot = [
    // ----- DỄ: 34 câu -----
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Ma túy là gì?", "options": ["Chất gây nghiện, gây tổn hại sức khỏe và bị pháp luật quản lý", "Một loại nước giải khát", "Một loại thuốc bổ"], "answer": 0, "explanation": "Ma túy là chất gây nghiện, ảnh hưởng xấu đến sức khỏe, tinh thần và bị pháp luật quản lý.", "id": "shoot-e-01"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Chất nào sau đây là ma túy truyền thống?", "options": ["Thuốc phiện", "Nước cam", "Sữa tươi"], "answer": 0, "explanation": "Thuốc phiện là một loại ma túy truyền thống có nguồn gốc từ cây thuốc phiện.", "id": "shoot-e-02"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Chất nào sau đây là ma túy tổng hợp?", "options": ["Ma túy đá", "Nước lọc", "Bánh mì"], "answer": 0, "explanation": "Ma túy đá (methamphetamine) là ma túy tổng hợp, được tạo ra bằng phản ứng hóa học.", "id": "shoot-e-03"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "“Ma túy đá” là tên gọi của chất nào?", "options": ["Methamphetamine", "Paracetamol", "Vitamin C"], "answer": 0, "explanation": "Ma túy đá là tên thường gọi của methamphetamine, một chất kích thích mạnh.", "id": "shoot-e-04"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Thuốc lắc thường được bán dưới dạng nào?", "options": ["Viên nén nhiều màu", "Bột giặt", "Kem đánh răng"], "answer": 0, "explanation": "Thuốc lắc (MDMA) thường ở dạng viên nén nhiều màu, dễ bị nhầm với kẹo.", "id": "shoot-e-05"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Cần sa có phải là ma túy không?", "options": ["Có", "Không", "Chỉ là cây cảnh"], "answer": 0, "explanation": "Cần sa là ma túy, có thể gây nghiện và ảnh hưởng đến não bộ.", "id": "shoot-e-06"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Heroin thuộc nhóm ma túy nào?", "options": ["Ma túy truyền thống", "Ma túy tổng hợp", "Không phải ma túy"], "answer": 0, "explanation": "Heroin có nguồn gốc từ thuốc phiện, thuộc nhóm ma túy truyền thống.", "id": "shoot-e-07"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "“Kẹo” không rõ nguồn gốc có thể chứa gì?", "options": ["Chất ma túy", "Chỉ có đường", "Chỉ có sữa"], "answer": 0, "explanation": "Kẹo lạ có thể bị tẩm chất ma túy, nên tuyệt đối không ăn khi không rõ nguồn gốc.", "id": "shoot-e-08"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "“Nước vui” là gì?", "options": ["Đồ uống có thể bị pha trộn chất ma túy", "Nước khoáng thiên nhiên", "Nước ép trái cây"], "answer": 0, "explanation": "Nước vui thường là đồ uống bị pha chất ma túy, rất nguy hiểm cho người sử dụng.", "id": "shoot-e-09"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Thuốc lá điện tử có nguy cơ gì?", "options": ["Có thể bị tẩm chất ma túy", "Hoàn toàn vô hại", "Chỉ giúp thư giãn"], "answer": 0, "explanation": "Thuốc lá điện tử có thể chứa nicotine và bị tẩm chất ma túy, gây nghiện và ngộ độc.", "id": "shoot-e-10"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Dùng ma túy lần đầu có thể gây gì?", "options": ["Ngộ độc, rối loạn tâm thần, thậm chí tử vong", "Không ảnh hưởng gì", "Chỉ hơi buồn ngủ"], "answer": 0, "explanation": "Phản ứng với ma túy rất khó lường, có thể gây ngộ độc nặng hoặc tử vong ngay lần đầu.", "id": "shoot-e-11"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Ma túy gây hại chủ yếu cho cơ quan nào?", "options": ["Não, tim, gan, phổi", "Chỉ móng tay", "Chỉ tóc"], "answer": 0, "explanation": "Ma túy tác động lên não và gây tổn thương nhiều cơ quan như tim, gan, phổi.", "id": "shoot-e-12"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Sử dụng ma túy ảnh hưởng đến học tập như thế nào?", "options": ["Giảm tập trung, sa sút, dễ bỏ học", "Học giỏi hơn", "Không ảnh hưởng"], "answer": 0, "explanation": "Ma túy làm giảm trí nhớ, tập trung và sức khỏe nên kết quả học tập sa sút.", "id": "shoot-e-13"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Vì sao ma túy gây nghiện?", "options": ["Vì tác động lên não gây lệ thuộc", "Vì có vị ngọt", "Vì giá rẻ"], "answer": 0, "explanation": "Ma túy tác động vào hệ thưởng của não, khiến người dùng lệ thuộc và khó bỏ.", "id": "shoot-e-14"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Khi đã nghiện, người dùng thường làm gì?", "options": ["Mất kiểm soát, tìm mọi cách để có thuốc", "Tự bỏ thuốc dễ dàng", "Không còn ham muốn"], "answer": 0, "explanation": "Nghiện khiến người dùng mất kiểm soát, bỏ bê học tập, công việc để tìm thuốc.", "id": "shoot-e-15"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Ma túy ảnh hưởng đến gia đình như thế nào?", "options": ["Tốn tiền, nợ nần, mất hạnh phúc", "Làm gia đình giàu hơn", "Không ảnh hưởng"], "answer": 0, "explanation": "Chi phí mua ma túy rất lớn, gây nợ nần và tan vỡ hạnh phúc gia đình.", "id": "shoot-e-16"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Dùng chung kim tiêm khi tiêm ma túy có nguy cơ gì?", "options": ["Lây HIV, viêm gan B và C", "Chỉ bị đau tay", "Không có nguy cơ"], "answer": 0, "explanation": "Kim tiêm dính máu có thể truyền HIV và các vi-rút viêm gan B, C.", "id": "shoot-e-17"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Quá liều ma túy có thể dẫn đến hậu quả gì?", "options": ["Tử vong", "Khỏi bệnh", "Thông minh hơn"], "answer": 0, "explanation": "Quá liều ma túy có thể gây hôn mê, suy hô hấp và tử vong.", "id": "shoot-e-18"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Có loại ma túy nào được coi là “an toàn” không?", "options": ["Không", "Có, ma túy nhẹ", "Có, ma túy thử một lần"], "answer": 0, "explanation": "Không có ma túy an toàn; mọi chất ma túy đều có nguy cơ gây nghiện và tổn hại.", "id": "shoot-e-19"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Câu “Thử một lần không sao” đúng hay sai?", "options": ["Sai", "Đúng", "Đúng với ma túy nhẹ"], "answer": 0, "explanation": "Thử một lần vẫn có thể gây ngộ độc, nghiện và ảnh hưởng lâu dài.", "id": "shoot-e-20"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Sản phẩm nào có thể bị tẩm ma túy?", "options": ["Bánh kẹo, nước uống lạ", "Rau muống", "Gạo"], "answer": 0, "explanation": "Kẹo, bánh, nước uống không rõ nguồn gốc có thể bị tẩm chất ma túy.", "id": "shoot-e-21"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Người bán ma túy thường nhắm đến ai?", "options": ["Học sinh, người trẻ", "Chỉ người già", "Chỉ bác sĩ"], "answer": 0, "explanation": "Học sinh, người trẻ dễ bị dụ dỗ nên thường là đối tượng bị nhắm đến.", "id": "shoot-e-22"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Khi bạn rủ dùng thử “kẹo lạ”, em nên làm gì?", "options": ["Từ chối và báo người lớn", "Ăn thử một viên", "Cất vào cặp"], "answer": 0, "explanation": "Cần từ chối, không dùng và báo người lớn để được bảo vệ.", "id": "shoot-e-23"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Phát hiện gói bột lạ trong lớp, em nên làm gì?", "options": ["Không chạm vào, báo thầy cô", "Nếm thử", "Mang về nhà"], "answer": 0, "explanation": "Không chạm vào vật lạ nghi là ma túy; cần báo thầy cô xử lý an toàn.", "id": "shoot-e-24"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Ma túy có thể gây bệnh tâm thần nào?", "options": ["Loạn thần, hoang tưởng, ảo giác", "Cận thị", "Sâu răng"], "answer": 0, "explanation": "Ma túy, đặc biệt ma túy tổng hợp, có thể gây loạn thần, hoang tưởng và ảo giác.", "id": "shoot-e-25"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Học sinh sử dụng ma túy có thể bị gì?", "options": ["Vi phạm pháp luật, ảnh hưởng tương lai", "Được khen thưởng", "Không bị gì"], "answer": 0, "explanation": "Sử dụng ma túy là hành vi vi phạm pháp luật, ảnh hưởng nghiêm trọng đến tương lai.", "id": "shoot-e-26"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Ma túy tổng hợp nguy hiểm vì sao?", "options": ["Thành phần khó kiểm soát, dễ quá liều", "Có vị dễ uống", "Giá thành cao"], "answer": 0, "explanation": "Ma túy tổng hợp có hàm lượng và tạp chất không ổn định nên rất dễ gây quá liều.", "id": "shoot-e-27"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Thuốc lá điện tử có hại không?", "options": ["Có, chứa nicotine và có thể bị tẩm ma túy", "Không, chỉ là hơi nước", "Chỉ hại khi dùng nhiều"], "answer": 0, "explanation": "Thuốc lá điện tử chứa nicotine gây nghiện và có thể bị pha trộn chất ma túy.", "id": "shoot-e-28"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Người nghiện ma túy cần gì để cai nghiện?", "options": ["Điều trị y tế và hỗ trợ gia đình", "Bị xa lánh hoàn toàn", "Tự bỏ một mình"], "answer": 0, "explanation": "Cai nghiện cần hỗ trợ y tế, tâm lý và sự đồng hành của gia đình.", "id": "shoot-e-29"},
    {"stall": "shoot", "difficulty": "easy", "type": "mcq", "question": "Cách tốt nhất để không nghiện ma túy là gì?", "options": ["Không thử, không sử dụng", "Thử một lần rồi bỏ", "Chỉ dùng khi buồn"], "answer": 0, "explanation": "Cách phòng ngừa hiệu quả nhất là nói không với ma túy ngay từ đầu.", "id": "shoot-e-30"},
    {"stall": "shoot", "difficulty": "easy", "type": "short", "question": "Kể tên hai loại ma túy mà em biết.", "sampleAnswer": "Ví dụ: thuốc phiện (heroin) và ma túy đá (methamphetamine).", "explanation": "Có nhiều loại ma túy như thuốc phiện, heroin, cần sa, ma túy đá, thuốc lắc, ketamine.", "id": "shoot-e-31"},
    {"stall": "shoot", "difficulty": "easy", "type": "short", "question": "Ma túy gây hại như thế nào cho việc học tập?", "sampleAnswer": "Làm giảm tập trung, trí nhớ, dễ bỏ học và mất cơ hội học tập.", "explanation": "Ma túy ảnh hưởng đến não và sức khỏe nên học sinh khó tiếp thu, chán học và sa sút.", "id": "shoot-e-32"},
    {"stall": "shoot", "difficulty": "easy", "type": "short", "question": "Vì sao không nên thử ma túy dù chỉ một lần?", "sampleAnswer": "Vì có thể gây nghiện, ngộ độc, tổn thương não và ảnh hưởng cả tương lai.", "explanation": "Phản ứng với ma túy khó lường; chỉ một lần cũng có thể gây hại nặng hoặc tử vong.", "id": "shoot-e-33"},
    {"stall": "shoot", "difficulty": "easy", "type": "short", "question": "Khi được bạn rủ dùng thử thuốc lá điện tử có mùi lạ, em nên làm gì?", "sampleAnswer": "Từ chối, không dùng và báo cho thầy cô hoặc người lớn.", "explanation": "Cần từ chối dứt khoát và tìm người lớn tin cậy để được hỗ trợ.", "id": "shoot-e-34"},
    // ----- TRUNG BÌNH: 33 câu -----
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Methamphetamine còn được gọi là gì?", "options": ["Ma túy đá", "Thuốc cảm", "Kẹo gừng"], "answer": 0, "explanation": "Methamphetamine thường được gọi là ma túy đá, một chất kích thích rất mạnh.", "id": "shoot-m-01"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "MDMA thường có tên gọi nào?", "options": ["Thuốc lắc", "Thuốc ngủ", "Thuốc bổ"], "answer": 0, "explanation": "MDMA thường được gọi là thuốc lắc, thường ở dạng viên nén.", "id": "shoot-m-02"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Ketamine thường bị lạm dụng trong hình thức nào?", "options": ["Pha vào đồ uống, “nước vui”", "Làm gia vị nấu ăn", "Làm thuốc đánh răng"], "answer": 0, "explanation": "Ketamine có thể bị pha vào đồ uống, gây mất kiểm soát và nguy hiểm.", "id": "shoot-m-03"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Ma túy tổng hợp khác ma túy truyền thống ở điểm nào?", "options": ["Được tổng hợp hóa học, tác động mạnh và khó kiểm soát", "Có nguồn gốc từ rau củ", "Không gây nghiện"], "answer": 0, "explanation": "Ma túy tổng hợp được tạo bằng hóa chất, tác động mạnh và thành phần khó kiểm soát.", "id": "shoot-m-04"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Vì sao “kẹo” ma túy khó nhận biết?", "options": ["Màu sắc, mùi vị giống kẹo thường", "Vì có nhãn rõ ràng", "Vì có vị đắng"], "answer": 0, "explanation": "Kẹo ma túy thường được làm giống kẹo thường nên rất khó nhận biết bằng mắt.", "id": "shoot-m-05"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "“Nước vui” nguy hiểm vì sao?", "options": ["Dễ bị pha thuốc với liều không rõ", "Vì uống quá lạnh", "Vì có ga"], "answer": 0, "explanation": "Nước vui có thể chứa chất ma túy với liều không rõ, dễ gây ngộ độc.", "id": "shoot-m-06"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Pod thuốc lá điện tử tẩm ma túy có đặc điểm gì?", "options": ["Hương vị hấp dẫn, không rõ nguồn gốc", "Có tem kiểm định", "Chỉ dùng cho người lớn"], "answer": 0, "explanation": "Pod tẩm ma túy thường có mùi thơm hấp dẫn và không rõ nguồn gốc.", "id": "shoot-m-07"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Dùng ma túy đá lâu ngày gây gì?", "options": ["Suy nhược, loạn thần, sụt cân", "Tăng cân, khỏe mạnh", "Chỉ hơi mệt"], "answer": 0, "explanation": "Ma túy đá gây suy nhược, sụt cân, loạn thần và nhiều tổn thương não.", "id": "shoot-m-08"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Thuốc lắc ảnh hưởng đến cơ thể như thế nào?", "options": ["Tim mạch, thân nhiệt, tâm thần", "Chỉ làm đẹp da", "Chỉ làm buồn ngủ"], "answer": 0, "explanation": "Thuốc lắc có thể gây tăng thân nhiệt, rối loạn tim mạch và tâm thần.", "id": "shoot-m-09"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Ma túy ảnh hưởng đến não như thế nào?", "options": ["Thay đổi hệ thưởng, gây nghiện và tổn thương não", "Làm não khỏe hơn", "Không ảnh hưởng"], "answer": 0, "explanation": "Ma túy tác động vào hệ thưởng của não, gây lệ thuộc và tổn thương lâu dài.", "id": "shoot-m-10"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Nghiện ma túy ảnh hưởng tài chính gia đình ra sao?", "options": ["Chi phí lớn, dễ nợ nần", "Không ảnh hưởng", "Làm gia đình giàu hơn"], "answer": 0, "explanation": "Người nghiện thường tiêu rất nhiều tiền, gây nợ nần và khó khăn cho gia đình.", "id": "shoot-m-11"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Người nghiện ma túy có thể mất việc hoặc bỏ học không?", "options": ["Có", "Không", "Chỉ khi lớn tuổi"], "answer": 0, "explanation": "Nghiện ma túy làm giảm sức khỏe, tập trung nên dễ mất việc, bỏ học.", "id": "shoot-m-12"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Dùng chất kích thích rồi quan hệ tình dục không an toàn có nguy cơ gì?", "options": ["Lây HIV và các bệnh lây truyền qua đường tình dục", "Không nguy hiểm", "Chỉ bị cảm"], "answer": 0, "explanation": "Mất kiểm soát khi dùng chất kích thích có thể dẫn đến quan hệ không an toàn và lây bệnh.", "id": "shoot-m-13"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Ma túy có thể gây tai nạn giao thông không?", "options": ["Có, vì giảm phản xạ và mất kiểm soát", "Không", "Chỉ khi trời mưa"], "answer": 0, "explanation": "Ma túy làm giảm phản xạ, gây buồn ngủ hoặc ảo giác, rất dễ gây tai nạn.", "id": "shoot-m-14"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Vì sao ma túy tổng hợp dễ gây quá liều?", "options": ["Hàm lượng hoạt chất không ổn định", "Vì có vị ngọt", "Vì dễ tan trong nước"], "answer": 0, "explanation": "Hàm lượng và tạp chất thay đổi khiến người dùng khó kiểm soát liều, dễ quá liều.", "id": "shoot-m-15"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Xét nghiệm ma túy dùng để làm gì?", "options": ["Phát hiện chất ma túy trong cơ thể", "Đo chiều cao", "Kiểm tra thị lực"], "answer": 0, "explanation": "Xét nghiệm giúp phát hiện chất ma túy và hỗ trợ điều trị kịp thời.", "id": "shoot-m-16"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Cai nghiện ma túy có thể thực hiện ở đâu?", "options": ["Cơ sở y tế hoặc trung tâm cai nghiện", "Quán cà phê", "Trên mạng xã hội"], "answer": 0, "explanation": "Cai nghiện cần được thực hiện tại cơ sở y tế hoặc trung tâm có chuyên môn.", "id": "shoot-m-17"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Gia đình nên làm gì khi phát hiện con nghiện ma túy?", "options": ["Đưa con đi điều trị, không kỳ thị", "Đuổi con ra khỏi nhà", "Giấu kín và mặc kệ"], "answer": 0, "explanation": "Gia đình cần đồng hành, đưa con đi điều trị và tránh kỳ thị.", "id": "shoot-m-18"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Bạn bè nên làm gì khi thấy bạn dùng ma túy?", "options": ["Báo người lớn và khuyên bạn đi điều trị", "Cùng dùng thử", "Quay video đăng mạng"], "answer": 0, "explanation": "Cần báo người lớn để bạn được hỗ trợ và điều trị kịp thời.", "id": "shoot-m-19"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Ma túy có thể gây chết người do nguyên nhân nào?", "options": ["Quá liều, tai biến tim mạch, suy hô hấp", "Do uống nhiều nước", "Do ngủ đủ giấc"], "answer": 0, "explanation": "Quá liều và các biến chứng tim mạch, hô hấp có thể gây tử vong.", "id": "shoot-m-20"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Thuốc lá điện tử có được coi là vô hại không?", "options": ["Không", "Có", "Chỉ khi có hương trái cây"], "answer": 0, "explanation": "Thuốc lá điện tử chứa nicotine và nhiều hóa chất, không hề vô hại.", "id": "shoot-m-21"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Sử dụng ma túy có vi phạm pháp luật không?", "options": ["Có", "Không", "Chỉ khi bán"], "answer": 0, "explanation": "Sử dụng, tàng trữ, mua bán ma túy đều là hành vi vi phạm pháp luật.", "id": "shoot-m-22"},
    {"stall": "shoot", "difficulty": "medium", "type": "mcq", "question": "Hành vi mua bán ma túy bị xử lý như thế nào?", "options": ["Nghiêm khắc theo pháp luật", "Chỉ nhắc nhở", "Không xử lý"], "answer": 0, "explanation": "Mua bán ma túy là tội phạm và bị xử lý nghiêm theo pháp luật.", "id": "shoot-m-23"},
    {"stall": "shoot", "difficulty": "medium", "type": "short", "question": "Phân biệt ngắn gọn ma túy truyền thống và ma túy tổng hợp.", "sampleAnswer": "Ma túy truyền thống có nguồn gốc tự nhiên như thuốc phiện, cần sa; ma túy tổng hợp được tổng hợp bằng hóa học như ma túy đá, thuốc lắc, ketamine.", "explanation": "Ma túy truyền thống chủ yếu từ cây, lá; ma túy tổng hợp do con người tổng hợp bằng hóa chất.", "id": "shoot-m-24"},
    {"stall": "shoot", "difficulty": "medium", "type": "short", "question": "Vì sao “nước vui” có thể rất nguy hiểm?", "sampleAnswer": "Vì thường bị pha trộn chất ma túy với hàm lượng không rõ, dễ gây quá liều và mất kiểm soát.", "explanation": "Không biết trong nước có chất gì và liều bao nhiêu nên rất dễ ngộ độc.", "id": "shoot-m-25"},
    {"stall": "shoot", "difficulty": "medium", "type": "short", "question": "Nêu hai tác hại của ma túy đối với sức khỏe.", "sampleAnswer": "Gây tổn thương não, tim, gan, phổi; có thể gây rối loạn tâm thần và tử vong do quá liều.", "explanation": "Ma túy hủy hoại nhiều cơ quan và gây nghiện, ảnh hưởng lâu dài.", "id": "shoot-m-26"},
    {"stall": "shoot", "difficulty": "medium", "type": "short", "question": "Nêu hai tác hại của ma túy đối với gia đình.", "sampleAnswer": "Tốn nhiều tiền, nợ nần và gây mất hạnh phúc, tan vỡ gia đình.", "explanation": "Nghiện ma túy làm kinh tế gia đình kiệt quệ và gây đau khổ cho người thân.", "id": "shoot-m-27"},
    {"stall": "shoot", "difficulty": "medium", "type": "short", "question": "Vì sao không nên ăn kẹo hoặc uống nước lạ được người khác cho?", "sampleAnswer": "Vì sản phẩm không rõ nguồn gốc có thể bị tẩm chất ma túy, gây ngộ độc và nghiện.", "explanation": "Cần từ chối đồ ăn, đồ uống lạ để tránh bị tẩm chất ma túy.", "id": "shoot-m-28"},
    {"stall": "shoot", "difficulty": "medium", "type": "short", "question": "Ma túy ảnh hưởng đến kết quả học tập như thế nào?", "sampleAnswer": "Làm giảm trí nhớ, tập trung, sức khỏe, khiến học sinh chán học, bỏ học và kết quả sa sút.", "explanation": "Ma túy tác động xấu đến não và sức khỏe nên việc học bị ảnh hưởng nghiêm trọng.", "id": "shoot-m-29"},
    {"stall": "shoot", "difficulty": "medium", "type": "short", "question": "Thuốc lá điện tử có thể chứa ma túy bằng cách nào?", "sampleAnswer": "Tinh dầu hoặc pod có thể bị pha trộn chất ma túy, thường có mùi thơm hấp dẫn nên khó nhận biết.", "explanation": "Pod và tinh dầu không rõ nguồn gốc có thể bị tẩm ma túy.", "id": "shoot-m-30"},
    {"stall": "shoot", "difficulty": "medium", "type": "short", "question": "Khi nghi ngờ một bạn đang sử dụng ma túy, em nên làm gì?", "sampleAnswer": "Khuyên bạn dừng lại, báo cho thầy cô hoặc gia đình để bạn được hỗ trợ, điều trị kịp thời.", "explanation": "Cần báo người lớn tin cậy, không bao che và không cùng bạn sử dụng.", "id": "shoot-m-31"},
    {"stall": "shoot", "difficulty": "medium", "type": "short", "question": "Vì sao dùng chung kim tiêm khi tiêm ma túy lại nguy hiểm?", "sampleAnswer": "Vì máu dính trên kim có thể truyền HIV, viêm gan B và C từ người này sang người khác.", "explanation": "Kim tiêm dính máu là đường lây nhiễm nguy hiểm.", "id": "shoot-m-32"},
    {"stall": "shoot", "difficulty": "medium", "type": "short", "question": "Nêu một biện pháp để học sinh phòng tránh ma túy.", "sampleAnswer": "Không thử chất lạ, tránh tụ điểm và bạn bè xấu, tham gia hoạt động lành mạnh và báo người lớn khi bị rủ rê.", "explanation": "Phòng tránh bằng cách nói không, chọn bạn tốt và tìm người lớn hỗ trợ.", "id": "shoot-m-33"},
    // ----- KHÓ: 33 câu -----
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Một học sinh được mời thử “kẹo” tại tiệc. Cách xử lý nào đúng nhất?", "options": ["Từ chối khéo, rời đi và báo người lớn", "Ăn thử cho biết", "Mang về cho bạn khác"], "answer": 0, "explanation": "Cần từ chối, rời khỏi tình huống nguy hiểm và báo người lớn tin cậy.", "id": "shoot-h-01"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Bạn thấy một pod lạ có mùi thơm khác thường. Em nên làm gì?", "options": ["Không dùng, báo thầy cô", "Hút thử", "Đưa cho bạn hút"], "answer": 0, "explanation": "Pod lạ có thể bị tẩm ma túy; không dùng và báo thầy cô để kiểm tra.", "id": "shoot-h-02"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Người nghiện ma túy đá có thể gặp triệu chứng gì?", "options": ["Hoang tưởng, ảo giác, loạn thần", "Chỉ hơi buồn ngủ", "Không có triệu chứng"], "answer": 0, "explanation": "Ma túy đá gây loạn thần, hoang tưởng, ảo giác và nhiều rối loạn tâm thần.", "id": "shoot-h-03"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Vì sao ma túy tổng hợp nguy hiểm hơn tưởng tượng?", "options": ["Công thức biến đổi, có nhiều tạp chất", "Vì có màu đẹp", "Vì dễ mua"], "answer": 0, "explanation": "Thành phần ma túy tổng hợp thay đổi liên tục, có thể chứa tạp chất rất độc.", "id": "shoot-h-04"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Một bạn bị bạn xấu ép dùng ma túy. Em nên làm gì?", "options": ["Tìm người lớn hoặc công an hỗ trợ, không im lặng", "Khuyên bạn làm theo", "Quay video"], "answer": 0, "explanation": "Bị ép dùng chất gây nghiện là nguy hiểm; cần báo người lớn hoặc công an.", "id": "shoot-h-05"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Hành vi tàng trữ ma túy để bán bị xử lý như thế nào?", "options": ["Xử lý hình sự", "Chỉ nhắc nhở", "Không xử lý"], "answer": 0, "explanation": "Tàng trữ, mua bán ma túy là tội phạm và bị xử lý hình sự.", "id": "shoot-h-06"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Người dưới 18 tuổi sử dụng ma túy có bị xử lý không?", "options": ["Có, tùy mức độ vi phạm", "Không bao giờ", "Chỉ khi trên 18 tuổi"], "answer": 0, "explanation": "Người chưa thành niên vi phạm pháp luật về ma túy vẫn bị xử lý theo quy định.", "id": "shoot-h-07"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Vì sao cần điều trị nghiện thay vì chỉ trừng phạt?", "options": ["Để giúp người nghiện cai nghiện và tái hòa nhập", "Để họ bị xa lánh", "Để họ không đi học"], "answer": 0, "explanation": "Điều trị giúp cai nghiện, phục hồi sức khỏe và tái hòa nhập cộng đồng.", "id": "shoot-h-08"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Ma túy có thể làm tăng nguy cơ bệnh lây truyền qua đường máu vì sao?", "options": ["Do dùng chung kim tiêm", "Do dùng chung bát đũa", "Do bắt tay"], "answer": 0, "explanation": "Dùng chung kim tiêm khi tiêm ma túy là đường lây HIV, viêm gan B, C.", "id": "shoot-h-09"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Dấu hiệu nào có thể gợi ý ai đó đang dùng ma túy?", "options": ["Thay đổi tâm trạng, giấu diếm, mất tiền", "Học giỏi hơn", "Ăn nhiều hơn"], "answer": 0, "explanation": "Thay đổi tâm trạng, giấu diếm, mất tập trung và tiêu tiền bất thường là dấu hiệu cần chú ý.", "id": "shoot-h-10"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Khi phát hiện bạn mang ma túy đến trường, em nên làm gì?", "options": ["Báo ngay thầy cô", "Giữ bí mật", "Cùng bạn cất giấu"], "answer": 0, "explanation": "Cần báo thầy cô để bảo vệ bạn và cả lớp khỏi nguy hiểm.", "id": "shoot-h-11"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Vì sao không được tự ý dùng thuốc giảm đau của người khác?", "options": ["Có thể chứa chất gây nghiện hoặc không phù hợp", "Vì thuốc nào cũng giống nhau", "Vì thuốc đắt tiền"], "answer": 0, "explanation": "Dùng thuốc không theo chỉ định có thể gây ngộ độc, nghiện hoặc tương tác nguy hiểm.", "id": "shoot-h-12"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Ma túy ảnh hưởng đến thai nhi như thế nào?", "options": ["Có thể gây dị tật, sinh non, nhẹ cân", "Không ảnh hưởng", "Làm thai nhi khỏe hơn"], "answer": 0, "explanation": "Ma túy có thể gây hại nghiêm trọng cho thai nhi và quá trình mang thai.", "id": "shoot-h-13"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Vì sao người nghiện dễ bị lợi dụng?", "options": ["Mất kiểm soát và luôn cần thuốc", "Vì quá thông minh", "Vì có nhiều tiền"], "answer": 0, "explanation": "Cơn nghiện khiến người dùng dễ bị lợi dụng, sai khiến làm việc xấu.", "id": "shoot-h-14"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Một người bị ngộ độc ma túy cần được gì?", "options": ["Gọi cấp cứu 115 ngay", "Để tự tỉnh", "Cho uống nước lạnh"], "answer": 0, "explanation": "Ngộ độc ma túy là cấp cứu khẩn cấp, cần gọi 115 và đưa đến cơ sở y tế.", "id": "shoot-h-15"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Vì sao không nên giấu khi biết bạn nghiện ma túy?", "options": ["Vì bạn có thể gặp nguy hiểm đến tính mạng", "Vì sợ mất điểm", "Vì không liên quan"], "answer": 0, "explanation": "Giấu diếm khiến bạn không được hỗ trợ kịp thời, có thể dẫn đến quá liều, tử vong.", "id": "shoot-h-16"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Truyền thông phòng chống ma túy nên làm gì?", "options": ["Cung cấp thông tin đúng và kỹ năng từ chối", "Đe dọa gây sợ hãi", "Che giấu thông tin"], "answer": 0, "explanation": "Truyền thông hiệu quả cần thông tin chính xác và kỹ năng từ chối thực tế.", "id": "shoot-h-17"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Câu nào đúng về “ma túy an toàn”?", "options": ["Không có ma túy an toàn", "Có ma túy nhẹ", "Có ma túy dùng một lần"], "answer": 0, "explanation": "Mọi chất ma túy đều có nguy cơ gây nghiện và tổn hại sức khỏe.", "id": "shoot-h-18"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Vì sao thuốc lá điện tử có thể là cửa ngõ dẫn đến ma túy?", "options": ["Tạo thói quen hút và dễ bị tẩm chất ma túy", "Vì có nhiều màu", "Vì giá rẻ"], "answer": 0, "explanation": "Thuốc lá điện tử tạo thói quen hút và pod có thể bị pha trộn ma túy.", "id": "shoot-h-19"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Hành vi rủ rê bạn dùng ma túy có thể bị xử lý không?", "options": ["Có", "Không", "Chỉ khi bạn đồng ý"], "answer": 0, "explanation": "Rủ rê, dụ dỗ người khác sử dụng ma túy là hành vi vi phạm pháp luật.", "id": "shoot-h-20"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Vì sao cần xét nghiệm khi nghi ngờ phơi nhiễm ma túy?", "options": ["Để phát hiện và xử lý kịp thời", "Để công khai với mọi người", "Để tự điều trị"], "answer": 0, "explanation": "Xét nghiệm giúp phát hiện chất và có hướng xử lý, điều trị kịp thời.", "id": "shoot-h-21"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Người cai nghiện cần hỗ trợ gì?", "options": ["Y tế, tâm lý và gia đình", "Bị xa lánh", "Tự bỏ một mình"], "answer": 0, "explanation": "Cai nghiện cần hỗ trợ toàn diện về y tế, tâm lý và gia đình.", "id": "shoot-h-22"},
    {"stall": "shoot", "difficulty": "hard", "type": "mcq", "question": "Vì sao nói ma túy hủy hoại tương lai?", "options": ["Ảnh hưởng sức khỏe, học tập và pháp lý", "Vì làm mất thời gian rảnh", "Vì không có lợi nhuận"], "answer": 0, "explanation": "Ma túy gây nghiện, bệnh tật, sa sút học tập và có thể dẫn đến vi phạm pháp luật.", "id": "shoot-h-23"},
    {"stall": "shoot", "difficulty": "hard", "type": "short", "question": "Bạn rủ em thử “kẹo” trong buổi sinh nhật. Em sẽ xử lý thế nào?", "sampleAnswer": "Từ chối dứt khoát, không ăn, rời khỏi tình huống và báo cho người lớn tin cậy.", "explanation": "Cần đặt an toàn lên trước, từ chối và tìm người lớn hỗ trợ.", "id": "shoot-h-24"},
    {"stall": "shoot", "difficulty": "hard", "type": "short", "question": "Em phát hiện bạn giấu một pod thuốc lá điện tử có mùi lạ. Em nên làm gì?", "sampleAnswer": "Không dùng thử, khuyên bạn bỏ và báo thầy cô hoặc gia đình để kiểm tra, hỗ trợ.", "explanation": "Pod lạ có thể chứa ma túy; cần báo người lớn để xử lý an toàn.", "id": "shoot-h-25"},
    {"stall": "shoot", "difficulty": "hard", "type": "short", "question": "Vì sao ma túy tổng hợp có thể gây quá liều nhanh?", "sampleAnswer": "Vì hàm lượng hoạt chất không ổn định, có nhiều tạp chất và tác động mạnh, khó kiểm soát liều dùng.", "explanation": "Thành phần thay đổi nên người dùng không biết mình đã dùng bao nhiêu chất.", "id": "shoot-h-26"},
    {"stall": "shoot", "difficulty": "hard", "type": "short", "question": "Nêu hai dấu hiệu có thể gợi ý một bạn đang dùng ma túy.", "sampleAnswer": "Thay đổi tâm trạng thất thường, giấu diếm, mất tập trung, sụt cân, xin tiền hoặc tránh giao tiếp.", "explanation": "Cần quan sát và báo người lớn khi thấy nhiều dấu hiệu bất thường.", "id": "shoot-h-27"},
    {"stall": "shoot", "difficulty": "hard", "type": "short", "question": "Khi thấy bạn ngất sau khi dùng chất lạ, em nên làm gì?", "sampleAnswer": "Gọi cấp cứu 115 ngay, đặt bạn ở tư thế an toàn và báo người lớn; không tự ý cho uống thuốc.", "explanation": "Cần gọi cấp cứu và báo người lớn, không giấu diếm.", "id": "shoot-h-28"},
    {"stall": "shoot", "difficulty": "hard", "type": "short", "question": "Vì sao không nên im lặng khi biết bạn nghiện ma túy?", "sampleAnswer": "Im lặng khiến bạn không được hỗ trợ, nguy cơ quá liều và tổn thương lâu dài; cần báo người lớn để giúp bạn.", "explanation": "Báo người lớn là cách giúp bạn thoát khỏi nguy hiểm.", "id": "shoot-h-29"},
    {"stall": "shoot", "difficulty": "hard", "type": "short", "question": "Nêu một việc gia đình nên làm khi phát hiện con nghiện ma túy.", "sampleAnswer": "Đưa con đến cơ sở y tế để được tư vấn, điều trị cai nghiện và đồng hành, không kỳ thị.", "explanation": "Gia đình cần bình tĩnh, tìm hỗ trợ chuyên môn và không ruồng bỏ con.", "id": "shoot-h-30"},
    {"stall": "shoot", "difficulty": "hard", "type": "short", "question": "Vì sao dùng chung kim tiêm khi tiêm ma túy làm tăng nguy cơ nhiễm HIV?", "sampleAnswer": "Vì kim tiêm dính máu có thể đưa vi-rút HIV từ người nhiễm sang người khác.", "explanation": "Máu nhiễm HIV trên kim có thể xâm nhập thẳng vào cơ thể người khác.", "id": "shoot-h-31"},
    {"stall": "shoot", "difficulty": "hard", "type": "short", "question": "Em sẽ tuyên truyền gì để bạn bè không thử ma túy?", "sampleAnswer": "Ma túy gây nghiện, hủy hoại sức khỏe, học tập và tương lai; hãy nói không và báo người lớn khi bị rủ rê.", "explanation": "Cần nhấn mạnh tác hại thật và kỹ năng từ chối.", "id": "shoot-h-32"},
    {"stall": "shoot", "difficulty": "hard", "type": "short", "question": "Vì sao pháp luật nghiêm cấm tàng trữ, mua bán ma túy?", "sampleAnswer": "Vì ma túy gây hại cho cá nhân, gia đình và xã hội; các hành vi này bị xử lý nghiêm để bảo vệ cộng đồng.", "explanation": "Pháp luật cấm để ngăn chặn tác hại và bảo vệ trật tự xã hội.", "id": "shoot-h-33"},
  ];

  // ===== Quầy Đua Ngựa: horse =====
  var horse = [
    // ----- DỄ: 34 câu -----
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Khi bạn rủ dùng thử ma túy, em nên làm gì?", "options": ["Từ chối dứt khoát", "Thử một lần", "Giữ kín"], "answer": 0, "explanation": "Cần nói không rõ ràng và tránh xa tình huống nguy hiểm.", "id": "horse-e-01"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Cách từ chối nào phù hợp khi bị rủ dùng chất lạ?", "options": ["“Mình không muốn, mình không thử”", "“Chắc để sau”", "“Đưa đây mình giữ”"], "answer": 0, "explanation": "Cần từ chối rõ ràng, không để cơ hội bị ép tiếp.", "id": "horse-e-02"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Khi bị ép dùng chất lạ, em nên làm gì?", "options": ["Rời đi và báo người lớn", "Làm theo để an toàn", "Im lặng"], "answer": 0, "explanation": "Cần ưu tiên an toàn, rời khỏi nơi nguy hiểm và báo người lớn.", "id": "horse-e-03"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Bạn bè rủ hút thuốc lá điện tử, em nên làm gì?", "options": ["Từ chối", "Hút thử", "Mua giúp bạn"], "answer": 0, "explanation": "Thuốc lá điện tử có hại và có thể chứa ma túy, nên từ chối.", "id": "horse-e-04"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Người lớn rủ em dùng thử chất lạ, em nên làm gì?", "options": ["Từ chối và báo người thân", "Làm theo vì là người lớn", "Giữ bí mật"], "answer": 0, "explanation": "Không ai có quyền ép em dùng chất gây nghiện; cần báo người thân.", "id": "horse-e-05"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Khi không muốn nhưng sợ mất lòng bạn, em nên làm gì?", "options": ["Vẫn nói không và giữ giới hạn", "Làm theo bạn", "Tránh mặt bạn mãi"], "answer": 0, "explanation": "Giữ giới hạn và nói không là cách bảo vệ bản thân.", "id": "horse-e-06"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Bạn nói “chỉ thử một lần thôi”, em nên làm gì?", "options": ["Kiên quyết từ chối", "Thử cho biết", "Rủ thêm bạn khác"], "answer": 0, "explanation": "Thử một lần vẫn có thể gây nghiện và ngộ độc.", "id": "horse-e-07"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Để tránh bị rủ rê ma túy, em nên làm gì?", "options": ["Chọn bạn tốt và tránh tụ điểm", "Đi chơi mọi nơi", "Giấu bố mẹ"], "answer": 0, "explanation": "Chọn bạn tốt, tránh tụ điểm và tham gia hoạt động lành mạnh giúp phòng tránh.", "id": "horse-e-08"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Khi thấy bạn bị lôi kéo dùng ma túy, em nên làm gì?", "options": ["Can ngăn và báo người lớn", "Cùng tham gia", "Quay video"], "answer": 0, "explanation": "Cần can ngăn và báo người lớn để bảo vệ bạn.", "id": "horse-e-09"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Nơi nào dễ bị rủ rê sử dụng ma túy?", "options": ["Tụ điểm vắng, tiệc không rõ nguồn", "Lớp học", "Thư viện"], "answer": 0, "explanation": "Tụ điểm vắng và tiệc không rõ nguồn dễ xuất hiện ma túy.", "id": "horse-e-10"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Em nên làm gì khi nhận đồ ăn lạ từ người lạ?", "options": ["Không dùng và báo người lớn", "Ăn thử", "Mang về nhà"], "answer": 0, "explanation": "Đồ ăn lạ có thể bị tẩm ma túy, cần từ chối và báo người lớn.", "id": "horse-e-11"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Khi bị đe dọa, em nên làm gì?", "options": ["Báo công an hoặc thầy cô", "Im lặng", "Làm theo yêu cầu"], "answer": 0, "explanation": "Cần báo công an, thầy cô hoặc người lớn để được bảo vệ.", "id": "horse-e-12"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Em có quyền gì khi bị ép dùng chất gây nghiện?", "options": ["Quyền từ chối và được bảo vệ", "Phải làm theo", "Không có quyền gì"], "answer": 0, "explanation": "Mọi người đều có quyền từ chối và được pháp luật bảo vệ.", "id": "horse-e-13"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Ai có thể giúp em khi bị rủ rê dùng ma túy?", "options": ["Thầy cô, gia đình, công an", "Chỉ bạn xấu", "Không ai"], "answer": 0, "explanation": "Thầy cô, gia đình và công an là những người có thể hỗ trợ.", "id": "horse-e-14"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Hành vi rủ rê bạn dùng ma túy là gì?", "options": ["Sai trái, có thể vi phạm pháp luật", "Bình thường", "Được khuyến khích"], "answer": 0, "explanation": "Rủ rê, dụ dỗ người khác dùng ma túy là hành vi sai trái và có thể bị xử lý.", "id": "horse-e-15"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Học sinh có được sử dụng ma túy không?", "options": ["Không", "Có", "Chỉ khi được cho phép"], "answer": 0, "explanation": "Học sinh và mọi công dân đều không được sử dụng ma túy.", "id": "horse-e-16"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Ma túy có được phép mua bán không?", "options": ["Không", "Có", "Chỉ ở một số nơi"], "answer": 0, "explanation": "Mua bán ma túy là hành vi bị pháp luật nghiêm cấm.", "id": "horse-e-17"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Khi phát hiện tụ điểm bán ma túy, em nên làm gì?", "options": ["Báo công an", "Đến xem", "Kể cho bạn bè"], "answer": 0, "explanation": "Cần báo công an để xử lý, không tự mình đến gần.", "id": "horse-e-18"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Số điện thoại khẩn cấp của công an là gì?", "options": ["113", "115", "114"], "answer": 0, "explanation": "113 là số khẩn cấp của công an.", "id": "horse-e-19"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Khi bạn có dấu hiệu ngộ độc chất lạ, em nên gọi số nào?", "options": ["115", "113", "114"], "answer": 0, "explanation": "115 là số cấp cứu y tế.", "id": "horse-e-20"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Kỹ năng từ chối ma túy gồm những bước nào?", "options": ["Nói không, rời đi, báo người lớn", "Im lặng, chờ đợi", "Thử rồi bỏ"], "answer": 0, "explanation": "Từ chối rõ ràng, rời khỏi tình huống và báo người lớn là kỹ năng quan trọng.", "id": "horse-e-21"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Nếu bị bạn bè cô lập vì từ chối ma túy, em nên làm gì?", "options": ["Tìm người lớn hỗ trợ", "Chiều theo bạn", "Tự cô lập"], "answer": 0, "explanation": "Cần tìm thầy cô, gia đình để được hỗ trợ, không nên làm theo.", "id": "horse-e-22"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Để bảo vệ bản thân, em nên làm gì?", "options": ["Không thử chất lạ", "Thử mọi thứ", "Tin người lạ"], "answer": 0, "explanation": "Không thử chất lạ là cách bảo vệ bản thân hiệu quả nhất.", "id": "horse-e-23"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Khi đi tiệc, em nên làm gì?", "options": ["Không uống đồ lạ, giữ đồ uống bên mình", "Uống mọi thứ được mời", "Để đồ uống ra xa"], "answer": 0, "explanation": "Cần cảnh giác với đồ uống lạ và giữ đồ uống bên mình.", "id": "horse-e-24"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Nếu bạn rủ trốn học để thử ma túy, em nên làm gì?", "options": ["Từ chối và báo người lớn", "Đi cùng", "Giữ bí mật"], "answer": 0, "explanation": "Cần từ chối và báo người lớn để ngăn hành vi nguy hiểm.", "id": "horse-e-25"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Hành vi nào là biểu hiện lôi kéo dùng ma túy?", "options": ["Cho tiền, quà để dụ dùng thử", "Rủ học bài", "Chia sẻ bữa ăn"], "answer": 0, "explanation": "Cho tiền, quà để dụ dùng thử là dấu hiệu lôi kéo nguy hiểm.", "id": "horse-e-26"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Khi bị rủ rê qua mạng, em nên làm gì?", "options": ["Chặn và báo người lớn", "Trả lời nhiệt tình", "Hẹn gặp"], "answer": 0, "explanation": "Cần chặn liên lạc, không hẹn gặp và báo người lớn.", "id": "horse-e-27"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Em nên chia sẻ với ai khi bị rủ rê?", "options": ["Người lớn tin cậy", "Bạn xấu", "Người lạ"], "answer": 0, "explanation": "Chia sẻ với người lớn tin cậy giúp em được bảo vệ kịp thời.", "id": "horse-e-28"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Luật Phòng, chống ma túy quy định gì?", "options": ["Cấm sử dụng, mua bán trái phép", "Cho phép dùng thử", "Chỉ cấm người lớn"], "answer": 0, "explanation": "Pháp luật nghiêm cấm sử dụng, tàng trữ, mua bán ma túy trái phép.", "id": "horse-e-29"},
    {"stall": "horse", "difficulty": "easy", "type": "mcq", "question": "Trách nhiệm của học sinh trong phòng chống ma túy là gì?", "options": ["Tuân thủ pháp luật và tuyên truyền", "Thử để biết", "Che giấu"], "answer": 0, "explanation": "Học sinh cần tuân thủ pháp luật, nói không và tuyên truyền phòng tránh.", "id": "horse-e-30"},
    {"stall": "horse", "difficulty": "easy", "type": "short", "question": "Nêu hai cách từ chối khi bị rủ dùng ma túy.", "sampleAnswer": "Nói rõ “Mình không dùng” và rời khỏi tình huống; báo cho người lớn tin cậy.", "explanation": "Từ chối dứt khoát, không giải thích dài dòng và tìm người lớn hỗ trợ.", "id": "horse-e-31"},
    {"stall": "horse", "difficulty": "easy", "type": "short", "question": "Khi bị ép dùng chất lạ, em sẽ làm gì?", "sampleAnswer": "Tìm cách rời đi, không uống hoặc ăn, sau đó báo ngay cho người lớn, thầy cô hoặc công an.", "explanation": "Ưu tiên an toàn, không làm theo lời đe dọa và báo người lớn.", "id": "horse-e-32"},
    {"stall": "horse", "difficulty": "easy", "type": "short", "question": "Vì sao không nên im lặng khi bạn bị lôi kéo?", "sampleAnswer": "Vì im lặng để bạn tiếp tục bị dụ dỗ, có thể dẫn đến nghiện và nguy hiểm; cần báo người lớn để giúp bạn.", "explanation": "Báo người lớn là cách bảo vệ bạn và ngăn hậu quả xấu.", "id": "horse-e-33"},
    {"stall": "horse", "difficulty": "easy", "type": "short", "question": "Em sẽ làm gì nếu thấy người lạ phát kẹo trong trường?", "sampleAnswer": "Không nhận kẹo, báo ngay cho thầy cô hoặc bảo vệ để kiểm tra.", "explanation": "Cần cảnh giác với quà lạ và báo người có trách nhiệm.", "id": "horse-e-34"},
    // ----- TRUNG BÌNH: 33 câu -----
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Bạn thân rủ em thử ma túy “cho biết”, em nên làm gì?", "options": ["Từ chối và khuyên bạn không nên thử", "Thử cùng bạn", "Giữ bí mật"], "answer": 0, "explanation": "Cần từ chối và khuyên bạn tránh xa ma túy.", "id": "horse-m-01"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Bạn bị nhóm xấu đe dọa nếu không dùng ma túy, em nên làm gì?", "options": ["Báo người lớn hoặc công an", "Làm theo", "Trốn tránh một mình"], "answer": 0, "explanation": "Cần báo người lớn, công an để được bảo vệ.", "id": "horse-m-02"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Cách nói nào kém hiệu quả nhất khi bị rủ rê?", "options": ["“Chắc để sau”", "“Mình không dùng”", "“Mình phải về”"], "answer": 0, "explanation": "Nói “để sau” dễ khiến bạn tiếp tục ép; cần từ chối rõ ràng.", "id": "horse-m-03"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Khi bạn rủ dùng ma túy qua mạng xã hội, em nên làm gì?", "options": ["Không gặp, chặn và báo người lớn", "Hẹn gặp thử", "Gửi địa chỉ nhà"], "answer": 0, "explanation": "Không hẹn gặp, chặn liên lạc và báo người lớn để an toàn.", "id": "horse-m-04"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Nếu bạn cho em một viên kẹo lạ, em nên làm gì?", "options": ["Không ăn và báo thầy cô", "Ăn thử", "Cất vào cặp"], "answer": 0, "explanation": "Kẹo lạ có thể chứa ma túy; không ăn và báo người lớn.", "id": "horse-m-05"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Khi bị dụ dỗ bằng tiền để dùng thử ma túy, em nên làm gì?", "options": ["Từ chối và báo người lớn", "Nhận tiền rồi thử", "Rủ bạn cùng thử"], "answer": 0, "explanation": "Không nhận tiền, từ chối và báo người lớn vì đây là hành vi dụ dỗ nguy hiểm.", "id": "horse-m-06"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Bạn bị lôi kéo vào nhóm kín bàn về ma túy, em nên làm gì?", "options": ["Rời nhóm và báo người lớn", "Ở lại nghe", "Tham gia bàn luận"], "answer": 0, "explanation": "Cần rời khỏi nhóm và báo người lớn để tránh bị lôi kéo.", "id": "horse-m-07"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Em nên làm gì để giúp bạn đang nghiện ma túy?", "options": ["Khuyên bạn điều trị và báo người lớn", "Xa lánh hoàn toàn", "Cùng bạn sử dụng"], "answer": 0, "explanation": "Cần khuyên bạn điều trị và báo người lớn để được hỗ trợ.", "id": "horse-m-08"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Hành vi nào là bạo lực khi ép người khác dùng ma túy?", "options": ["Đe dọa, đánh, ép uống", "Mời lịch sự", "Hỏi thăm"], "answer": 0, "explanation": "Đe dọa, đánh hoặc ép uống là hành vi bạo lực và vi phạm pháp luật.", "id": "horse-m-09"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Khi bị ép uống “nước vui”, em nên làm gì?", "options": ["Từ chối và tìm cách rời đi", "Uống thử", "Uống một ngụm nhỏ"], "answer": 0, "explanation": "Cần từ chối, không uống và rời khỏi tình huống nguy hiểm.", "id": "horse-m-10"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Nơi nào em nên tránh để không bị rủ rê?", "options": ["Quán karaoke vắng, tụ điểm lạ", "Thư viện trường", "Nhà sách"], "answer": 0, "explanation": "Tụ điểm vắng và không rõ nguồn dễ có ma túy, nên tránh.", "id": "horse-m-11"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Bạn rủ bỏ học đi chơi và thử chất lạ, em nên làm gì?", "options": ["Từ chối và báo người lớn", "Đi cùng", "Giữ bí mật"], "answer": 0, "explanation": "Cần từ chối và báo người lớn để ngăn hành vi nguy hiểm.", "id": "horse-m-12"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Nếu em đã lỡ dùng thử ma túy, em nên làm gì?", "options": ["Nói với người lớn và đi khám", "Tiếp tục dùng", "Giấu kín"], "answer": 0, "explanation": "Cần nói với người lớn, đến cơ sở y tế để được tư vấn và hỗ trợ kịp thời.", "id": "horse-m-13"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Vì sao cần báo ngay khi bị ép dùng ma túy?", "options": ["Để được bảo vệ kịp thời", "Để làm bạn sợ", "Để được khen"], "answer": 0, "explanation": "Báo ngay giúp em thoát khỏi nguy hiểm và ngăn chặn hành vi vi phạm.", "id": "horse-m-14"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Pháp luật quy định gì về người dưới 18 tuổi dùng ma túy?", "options": ["Bị xử lý, giáo dục và có thể phải cai nghiện", "Không bị xử lý", "Chỉ bị nhắc nhở"], "answer": 0, "explanation": "Người chưa thành niên vi phạm vẫn bị xử lý và có thể phải cai nghiện theo quy định.", "id": "horse-m-15"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Hành vi môi giới ma túy cho bạn bè bị xử lý như thế nào?", "options": ["Xử lý nghiêm theo pháp luật", "Chỉ nhắc nhở", "Không xử lý"], "answer": 0, "explanation": "Môi giới, rủ rê người khác dùng ma túy là hành vi bị pháp luật xử lý nghiêm.", "id": "horse-m-16"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Khi bị rủ rê, cách nào giúp em giữ an toàn?", "options": ["Đi cùng bạn tin cậy, không ở nơi lạ", "Đi một mình", "Đến nơi vắng"], "answer": 0, "explanation": "Nên đi cùng bạn tin cậy và tránh nơi vắng, không rõ nguồn.", "id": "horse-m-17"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Em nên nói gì với bạn rủ rê ma túy?", "options": ["“Mình không dùng, đừng rủ nữa”", "“Mình sẽ thử sau”", "“Cho mình xin số”"], "answer": 0, "explanation": "Cần từ chối rõ ràng và yêu cầu bạn không rủ rê nữa.", "id": "horse-m-18"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Khi bạn kể đã dùng ma túy, em nên làm gì?", "options": ["Giữ bí mật khéo léo và khuyên bạn báo người lớn", "Kể cho cả lớp", "Rủ bạn dùng tiếp"], "answer": 0, "explanation": "Cần tôn trọng, khuyên bạn tìm người lớn và cơ sở y tế hỗ trợ.", "id": "horse-m-19"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Nếu bạn đe dọa tự tử khi bị phát hiện dùng ma túy, em nên làm gì?", "options": ["Báo ngay người lớn và cơ sở y tế", "Giữ bí mật", "Mặc kệ"], "answer": 0, "explanation": "Đây là tình huống khẩn cấp, cần báo ngay người lớn và cơ sở y tế.", "id": "horse-m-20"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Vì sao kỹ năng từ chối quan trọng?", "options": ["Giúp bảo vệ bản thân trước áp lực", "Giúp có nhiều bạn hơn", "Giúp học giỏi hơn"], "answer": 0, "explanation": "Kỹ năng từ chối giúp em chống lại áp lực và bảo vệ sức khỏe.", "id": "horse-m-21"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Dấu hiệu nào cho thấy bạn bị lôi kéo dùng ma túy?", "options": ["Được cho quà, rủ thử chất lạ", "Rủ học bài", "Chia sẻ đồ ăn"], "answer": 0, "explanation": "Cho quà và rủ thử chất lạ là dấu hiệu lôi kéo cần cảnh giác.", "id": "horse-m-22"},
    {"stall": "horse", "difficulty": "medium", "type": "mcq", "question": "Khi thấy nhóm bạn tụ tập dùng chất lạ, em nên làm gì?", "options": ["Rời đi và báo người lớn", "Đến gần xem", "Xin thử"], "answer": 0, "explanation": "Cần rời khỏi nơi nguy hiểm và báo người lớn, công an.", "id": "horse-m-23"},
    {"stall": "horse", "difficulty": "medium", "type": "short", "question": "Kể ba bước từ chối ma túy.", "sampleAnswer": "Nói không rõ ràng, rời khỏi tình huống và báo cho người lớn tin cậy.", "explanation": "Ba bước: từ chối, rời đi, báo người lớn.", "id": "horse-m-24"},
    {"stall": "horse", "difficulty": "medium", "type": "short", "question": "Bạn thân rủ em thử ma túy, em sẽ nói gì?", "sampleAnswer": "“Mình không dùng, bạn cũng đừng thử; mình sẽ báo thầy cô để được giúp.”", "explanation": "Cần từ chối và khuyên bạn tìm người lớn hỗ trợ.", "id": "horse-m-25"},
    {"stall": "horse", "difficulty": "medium", "type": "short", "question": "Khi bị đe dọa ép dùng ma túy, em sẽ làm gì?", "sampleAnswer": "Tìm cách rời đi, không làm theo và báo ngay công an, thầy cô hoặc gia đình.", "explanation": "Không im lặng, tìm người lớn và cơ quan chức năng để được bảo vệ.", "id": "horse-m-26"},
    {"stall": "horse", "difficulty": "medium", "type": "short", "question": "Khi thấy bạn nghiện ma túy, em nên làm gì?", "sampleAnswer": "Khuyên bạn điều trị, báo gia đình hoặc thầy cô và không kỳ thị bạn.", "explanation": "Cần giúp bạn tiếp cận hỗ trợ y tế và gia đình.", "id": "horse-m-27"},
    {"stall": "horse", "difficulty": "medium", "type": "short", "question": "Vì sao cần báo người lớn khi bị rủ rê dùng ma túy?", "sampleAnswer": "Vì người lớn có thể bảo vệ, ngăn chặn và giúp em tránh nguy hiểm.", "explanation": "Báo người lớn giúp ngăn hành vi dụ dỗ và bảo vệ em.", "id": "horse-m-28"},
    {"stall": "horse", "difficulty": "medium", "type": "short", "question": "Em sẽ làm gì nếu nhận được tin nhắn rủ dùng ma túy?", "sampleAnswer": "Không trả lời, chặn người gửi, lưu bằng chứng và báo người lớn.", "explanation": "Cần chặn liên lạc và báo người lớn để xử lý.", "id": "horse-m-29"},
    {"stall": "horse", "difficulty": "medium", "type": "short", "question": "Nêu hai nơi em nên tránh để không bị rủ rê ma túy.", "sampleAnswer": "Tụ điểm vắng không rõ nguồn và quán karaoke, tiệc lạ không có người lớn tin cậy.", "explanation": "Tránh nơi vắng, tụ điểm và các cuộc vui không rõ nguồn.", "id": "horse-m-30"},
    {"stall": "horse", "difficulty": "medium", "type": "short", "question": "Nếu lỡ dùng thử ma túy, em nên làm gì?", "sampleAnswer": "Nói ngay với người lớn và đến cơ sở y tế để được tư vấn, kiểm tra và hỗ trợ.", "explanation": "Không giấu diếm; cần được y tế và gia đình hỗ trợ kịp thời.", "id": "horse-m-31"},
    {"stall": "horse", "difficulty": "medium", "type": "short", "question": "Nêu một quy định pháp luật về ma túy.", "sampleAnswer": "Cấm sử dụng, tàng trữ, mua bán, vận chuyển ma túy trái phép.", "explanation": "Pháp luật Việt Nam nghiêm cấm các hành vi liên quan đến ma túy trái phép.", "id": "horse-m-32"},
    {"stall": "horse", "difficulty": "medium", "type": "short", "question": "Em sẽ tuyên truyền gì cho bạn bè về phòng chống ma túy?", "sampleAnswer": "Nói không với ma túy, không thử chất lạ và báo người lớn khi bị rủ rê.", "explanation": "Tuyên truyền tác hại của ma túy và kỹ năng từ chối.", "id": "horse-m-33"},
    // ----- KHÓ: 33 câu -----
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Bạn thân nhờ em giữ hộ gói “kẹo” không rõ nguồn. Em nên làm gì?", "options": ["Từ chối và báo người lớn", "Giữ giúp bạn", "Mở ra xem"], "answer": 0, "explanation": "Không giữ vật lạ nghi là ma túy; cần từ chối và báo người lớn.", "id": "horse-h-01"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Bạn nhờ em chuyển một gói hàng giấu kín. Em nên làm gì?", "options": ["Từ chối và cảnh giác", "Chuyển giúp", "Nhận tiền công"], "answer": 0, "explanation": "Chuyển hàng giấu kín có thể là vận chuyển ma túy, rất nguy hiểm.", "id": "horse-h-02"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Người lạ cho tiền để em thử ma túy. Em nên làm gì?", "options": ["Từ chối và báo công an", "Nhận tiền và thử", "Rủ bạn cùng thử"], "answer": 0, "explanation": "Cần từ chối, không nhận tiền và báo công an vì đây là hành vi dụ dỗ.", "id": "horse-h-03"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Bạn bị nhóm xấu quay video ép dùng ma túy. Em nên làm gì?", "options": ["Báo công an, không làm theo", "Làm theo để được tha", "Xóa video"], "answer": 0, "explanation": "Cần báo công an và người lớn để được bảo vệ, không khuất phục.", "id": "horse-h-04"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Em phát hiện bạn mang ma túy vào trường. Em nên làm gì?", "options": ["Báo thầy cô ngay", "Giữ bí mật", "Cất giúp bạn"], "answer": 0, "explanation": "Cần báo thầy cô để bảo vệ bạn và cả trường.", "id": "horse-h-05"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Bạn rủ em trốn vào nhà vệ sinh dùng pod lạ. Em nên làm gì?", "options": ["Từ chối và báo thầy cô", "Đi cùng", "Đứng canh"], "answer": 0, "explanation": "Cần từ chối và báo thầy cô vì pod lạ có thể chứa ma túy.", "id": "horse-h-06"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Khi bị ép dùng ma túy, hành động nào ưu tiên?", "options": ["Bảo đảm an toàn, rời đi và gọi trợ giúp", "Đánh lại", "Im lặng chịu đựng"], "answer": 0, "explanation": "Ưu tiên an toàn: rời khỏi nơi nguy hiểm và gọi người lớn, công an.", "id": "horse-h-07"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Nếu bạn đưa em “nước vui” đã mở nắp, em nên làm gì?", "options": ["Không uống", "Uống một ngụm", "Uống rồi hỏi sau"], "answer": 0, "explanation": "Đồ uống đã mở nắp và không rõ nguồn có thể bị pha ma túy, không nên uống.", "id": "horse-h-08"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Bạn nói “không dùng thì không phải bạn”. Em nên làm gì?", "options": ["Giữ giới hạn và tìm bạn tốt hơn", "Làm theo để giữ bạn", "Cãi nhau"], "answer": 0, "explanation": "Không nên đánh đổi sức khỏe để giữ tình bạn; cần giữ giới hạn.", "id": "horse-h-09"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Em bị rủ rê dùng ma túy nhiều lần. Em nên làm gì?", "options": ["Báo người lớn để được bảo vệ", "Tự xử lý một mình", "Chiều theo"], "answer": 0, "explanation": "Bị rủ rê nhiều lần là nguy hiểm, cần báo người lớn can thiệp.", "id": "horse-h-10"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Hành vi tàng trữ ma túy để sử dụng bị xử lý thế nào?", "options": ["Vi phạm pháp luật, bị xử lý", "Không sao", "Chỉ bị nhắc nhở"], "answer": 0, "explanation": "Tàng trữ ma túy là hành vi vi phạm pháp luật và bị xử lý.", "id": "horse-h-11"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Người dưới 18 tuổi phạm tội về ma túy sẽ thế nào?", "options": ["Bị xử lý theo pháp luật", "Không bị gì", "Chỉ bị phê bình"], "answer": 0, "explanation": "Người chưa thành niên vẫn bị xử lý theo quy định của pháp luật.", "id": "horse-h-12"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Khi phát hiện người bán ma túy gần trường, em nên làm gì?", "options": ["Báo công an", "Đến mua thử", "Kể cho bạn bè"], "answer": 0, "explanation": "Cần báo công an để bảo vệ học sinh và cộng đồng.", "id": "horse-h-13"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Em nên làm gì khi bạn rủ thử chất lạ qua ứng dụng hẹn hò?", "options": ["Chặn, không gặp và báo người lớn", "Hẹn gặp", "Gửi ảnh cá nhân"], "answer": 0, "explanation": "Không gặp người lạ, chặn liên lạc và báo người lớn.", "id": "horse-h-14"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Vì sao không nên nhận quà từ người lạ?", "options": ["Vì có thể chứa chất cấm hoặc bị lợi dụng", "Vì quà thường rẻ", "Vì không lịch sự"], "answer": 0, "explanation": "Quà từ người lạ có thể chứa ma túy hoặc là cách dụ dỗ, lôi kéo.", "id": "horse-h-15"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Bạn bị ngộ độc sau khi dùng “kẹo”, em nên làm gì?", "options": ["Gọi 115 và báo người lớn", "Cho bạn uống nước", "Để bạn tự tỉnh"], "answer": 0, "explanation": "Cần gọi cấp cứu 115 ngay và báo người lớn.", "id": "horse-h-16"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Nếu bạn tự nhận đã nghiện, em nên làm gì?", "options": ["Khuyên bạn đi điều trị và báo người lớn", "Xa lánh bạn", "Giữ bí mật tuyệt đối"], "answer": 0, "explanation": "Cần khuyên bạn tìm điều trị và báo người lớn để được hỗ trợ.", "id": "horse-h-17"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Hành vi rủ rê, dụ dỗ người khác dùng ma túy sẽ thế nào?", "options": ["Bị pháp luật xử lý", "Được khen", "Không sao"], "answer": 0, "explanation": "Rủ rê, dụ dỗ người khác dùng ma túy là hành vi bị pháp luật xử lý.", "id": "horse-h-18"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Em nên làm gì để không bị lôi kéo?", "options": ["Nói không, tránh xa và báo người lớn", "Thử một lần", "Giữ bí mật"], "answer": 0, "explanation": "Cần nói không, tránh xa tụ điểm và báo người lớn khi bị rủ rê.", "id": "horse-h-19"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Khi bị bạn bè uy hiếp tinh thần, em nên làm gì?", "options": ["Tìm người lớn hoặc công an hỗ trợ", "Chịu đựng một mình", "Làm theo"], "answer": 0, "explanation": "Cần tìm người lớn, công an để được bảo vệ khỏi uy hiếp.", "id": "horse-h-20"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Vì sao cần giữ bí mật thông tin người nghiện?", "options": ["Để tôn trọng và tránh kỳ thị", "Để che giấu tội phạm", "Để không ai giúp"], "answer": 0, "explanation": "Giữ bí mật thông tin cá nhân giúp tôn trọng người bệnh và tránh kỳ thị.", "id": "horse-h-21"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Em nên làm gì nếu bị dụ dỗ qua game online?", "options": ["Không gặp, chặn và báo người lớn", "Hẹn gặp", "Cho số điện thoại"], "answer": 0, "explanation": "Không gặp người lạ qua game, chặn liên lạc và báo người lớn.", "id": "horse-h-22"},
    {"stall": "horse", "difficulty": "hard", "type": "mcq", "question": "Tình huống nào cần gọi 113?", "options": ["Bị đe dọa hoặc phát hiện mua bán ma túy", "Bị cảm nhẹ", "Quên bài tập"], "answer": 0, "explanation": "113 là số công an, dùng khi bị đe dọa hoặc phát hiện hành vi phạm pháp.", "id": "horse-h-23"},
    {"stall": "horse", "difficulty": "hard", "type": "short", "question": "Bạn nhờ em giữ gói kẹo lạ, em xử lý thế nào?", "sampleAnswer": "Từ chối giữ, không mở và báo ngay cho thầy cô hoặc người lớn để kiểm tra.", "explanation": "Không giữ vật lạ nghi là ma túy; cần báo người lớn.", "id": "horse-h-24"},
    {"stall": "horse", "difficulty": "hard", "type": "short", "question": "Bị nhóm xấu ép dùng ma túy, em làm gì?", "sampleAnswer": "Tìm cách rời đi, không làm theo, gọi người lớn hoặc công an để được bảo vệ.", "explanation": "Ưu tiên an toàn và báo cơ quan chức năng.", "id": "horse-h-25"},
    {"stall": "horse", "difficulty": "hard", "type": "short", "question": "Bạn nói “không thử thì không phải bạn”, em trả lời sao?", "sampleAnswer": "“Tình bạn không cần ma túy. Mình không dùng, và mình sẽ báo thầy cô để giúp bạn.”", "explanation": "Cần giữ giới hạn và không đánh đổi sức khỏe vì áp lực bạn bè.", "id": "horse-h-26"},
    {"stall": "horse", "difficulty": "hard", "type": "short", "question": "Em phát hiện bạn bán ma túy trong lớp, em làm gì?", "sampleAnswer": "Báo ngay thầy cô hoặc công an, không mua và không giữ bí mật.", "explanation": "Cần báo người có trách nhiệm để bảo vệ cả lớp.", "id": "horse-h-27"},
    {"stall": "horse", "difficulty": "hard", "type": "short", "question": "Bạn ngộ độc sau khi dùng chất lạ, em làm gì?", "sampleAnswer": "Gọi 115 ngay, báo người lớn và đặt bạn ở tư thế an toàn, không tự ý cho uống thuốc.", "explanation": "Cấp cứu kịp thời là ưu tiên hàng đầu.", "id": "horse-h-28"},
    {"stall": "horse", "difficulty": "hard", "type": "short", "question": "Nêu hai quy định pháp luật về ma túy liên quan đến học sinh.", "sampleAnswer": "Cấm sử dụng, tàng trữ, mua bán ma túy; người vi phạm bị xử lý theo pháp luật.", "explanation": "Học sinh cần tuân thủ pháp luật và không tham gia các hành vi liên quan ma túy.", "id": "horse-h-29"},
    {"stall": "horse", "difficulty": "hard", "type": "short", "question": "Em sẽ làm gì để giúp bạn cai nghiện?", "sampleAnswer": "Khuyên bạn đến cơ sở y tế, báo gia đình và đồng hành, không kỳ thị bạn.", "explanation": "Cần hỗ trợ bạn tìm điều trị và giữ thái độ tôn trọng.", "id": "horse-h-30"},
    {"stall": "horse", "difficulty": "hard", "type": "short", "question": "Bị rủ rê qua mạng, em xử lý thế nào?", "sampleAnswer": "Không trả lời, chặn người gửi, lưu bằng chứng và báo người lớn.", "explanation": "Cần chặn liên lạc và báo người lớn để được hỗ trợ.", "id": "horse-h-31"},
    {"stall": "horse", "difficulty": "hard", "type": "short", "question": "Vì sao cần báo công an khi biết tụ điểm ma túy?", "sampleAnswer": "Vì công an có thể ngăn chặn kịp thời, bảo vệ học sinh và cộng đồng khỏi nguy hiểm.", "explanation": "Báo công an giúp xử lý tụ điểm và ngăn ma túy lan rộng.", "id": "horse-h-32"},
    {"stall": "horse", "difficulty": "hard", "type": "short", "question": "Em hãy nêu một thông điệp tuyên truyền phòng chống ma túy.", "sampleAnswer": "“Nói không với ma túy – bảo vệ sức khỏe, học tập và tương lai của chính mình.”", "explanation": "Thông điệp cần rõ ràng, tích cực và khuyến khích tìm người lớn hỗ trợ.", "id": "horse-h-33"},
  ];

  return { duck: duck, shoot: shoot, horse: horse };
})();

/* ==========================================================================
   QUẢN LÝ LƯỢT CHƠI
   - Mỗi học sinh + độ khó có một lượt gồm đúng 30 câu.
   - Chia đều 10 câu cho mỗi quầy: duck / shoot / horse.
   - Lưu vào localStorage để 3 game đọc lại đúng bộ câu của lượt.
   ========================================================================== */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'fair_question_rounds_v1';
  var PLAYER_KEY = 'fair_player_state';
  var PROGRESS_KEY = 'fair_round_progress_v1';
  var PER_STALL = 10;
  var ROUND_SIZE = 30;
  var STALLS = {
    duck: { key: 'duck', name: 'Quầy Bắt Vịt', game: 'game-duck.html' },
    shoot: { key: 'shoot', name: 'Quầy Bắn Bóng', game: 'game-shoot.html' },
    horse: { key: 'horse', name: 'Quầy Đua Ngựa', game: 'game-horse.html' }
  };
  var LABELS = { easy: 'DỄ', medium: 'TRUNG BÌNH', hard: 'KHÓ' };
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
    var questions = {
      duck: drawStall('duck', diff, PER_STALL),
      shoot: drawStall('shoot', diff, PER_STALL),
      horse: drawStall('horse', diff, PER_STALL)
    };
    var round = {
      id: 'round_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8),
      studentName: name,
      difficulty: diff,
      difficultyLabel: LABELS[diff],
      createdAt: new Date().toISOString(),
      questionCount: ROUND_SIZE,
      perStall: PER_STALL,
      counts: {
        duck: questions.duck.length,
        shoot: questions.shoot.length,
        horse: questions.horse.length
      },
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
    if (round && round.questions && round.questionCount === ROUND_SIZE) return round;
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
    ['duck', 'shoot', 'horse'].forEach(function (stall) {
      (round.questions[stall] || []).forEach(function (question) {
        out.push(question);
      });
    });
    return out;
  }

  function getProgress(round) {
    var current = round && round.questions ? round : getRound();
    var result = {
      roundId: null,
      studentName: '',
      difficulty: '',
      difficultyLabel: '',
      total: 0,
      correct: 0,
      target: ROUND_SIZE,
      complete: false,
      byStall: {
        duck: { total: 0, answered: 0, correct: 0 },
        shoot: { total: 0, answered: 0, correct: 0 },
        horse: { total: 0, answered: 0, correct: 0 }
      }
    };
    if (!current) return result;

    result.roundId = current.id || null;
    result.studentName = current.studentName || '';
    result.difficulty = current.difficulty || '';
    result.difficultyLabel = current.difficultyLabel || LABELS[current.difficulty] || '';

    var store = readProgressStore();
    var entry = store.rounds[current.id] || {};
    var answered = entry.answered && typeof entry.answered === 'object' ? entry.answered : {};

    ['duck', 'shoot', 'horse'].forEach(function (stall) {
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

    result.complete = result.total >= (current.questionCount || ROUND_SIZE);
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
    entry.answered[questionId] = {
      correct: !!correct,
      at: new Date().toISOString()
    };
    entry.updatedAt = new Date().toISOString();
    store.rounds[current.id] = entry;
    writeProgressStore(store);
    return getProgress(current);
  }

  function resetProgress(round) {
    var current = round && round.questions ? round : getRound();
    if (!current || !current.id) return getProgress(current);
    var store = readProgressStore();
    delete store.rounds[current.id];
    writeProgressStore(store);
    return getProgress(current);
  }

  function formatSummary(round) {
    if (!round || !round.counts) return '';
    return 'Đã rút ' + round.questionCount + ' câu: ' +
      round.counts.duck + ' Bắt Vịt • ' +
      round.counts.shoot + ' Bắn Bóng • ' +
      round.counts.horse + ' Đua Ngựa.';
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
        total += (round.questions.duck || []).length +
          (round.questions.shoot || []).length +
          (round.questions.horse || []).length;
      }
    });
    return {
      rounds: rounds.length,
      questions: total,
      bank: {
        duck: (bank.duck || []).length,
        shoot: (bank.shoot || []).length,
        horse: (bank.horse || []).length
      }
    };
  }

  global.CauHoi300 = {
    version: '1.0.0',
    storageKey: STORAGE_KEY,
    playerKey: PLAYER_KEY,
    stalls: STALLS,
    labels: LABELS,
    perStall: PER_STALL,
    roundSize: ROUND_SIZE,
    bank: bank,
    createRound: createRound,
    startRound: startRound,
    getRound: getRound,
    getOrCreateRound: getOrCreateRound,
    getAssignedQuestions: getAssignedQuestions,
    getStallQuestions: getStallQuestions,
    getProgress: getProgress,
    markAnswered: markAnswered,
    resetProgress: resetProgress,
    formatSummary: formatSummary,
    savePlayerState: savePlayerState,
    clearRound: clearRound,
    clearAll: clearAll,
    stats: stats
  };
})(window);
