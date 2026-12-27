# Ngày thứ 49

Game web 3D bắn súng góc nhìn từ trên xuống, có lén lút, kể chuyện báo thù. Chạy thẳng trong trình duyệt, không cần cài gì.

> **Dành cho người từ 18 tuổi.** Game có bạo lực và máu cách điệu kiểu sơn mài. Mức máu và phần đứt lìa chỉnh hoặc tắt được trong Cài đặt.

## Trong game có gì

- Chín đêm ở Cảng Vọng, tám trùm, ba kết thúc. Đêm đã qua mà chơi lại thì phòng ốc xây mới hết: số phòng, lối đi, chỗ để chìa, đường tuần tra
- Nhân vật chính không nói được: người ngoài chỉ thấy tờ phiếu gọi món cô chìa ra, còn ý nghĩ thì người chơi đọc trong bong bóng
- Nối đòn: hạ xong một người thì lao sang người kế tiếp, máy quay lượn theo
- Trước mỗi đêm được xin quẻ, quẻ nào cũng có được có mất
- Thù cũ: lính sống sót nhớ mặt, đêm sau quay lại với biệt danh và cách phòng thủ riêng
- Nấu mì trước khi đi: tám nguyên liệu, tám công thức để tìm
- Biến cố giữa đêm: mất điện, mưa to, lính cãi nhau, xe rau tới, điện thoại reo
- Sáu con mèo để vuốt, mèo đi theo và dụ lính
- Giao diện dàn cho màn hình ngang trên điện thoại
- Trùm ba giai đoạn, có thế thủ phải bẻ gãy, mỗi giai đoạn đổi chiêu, sân đấu đổi cảnh theo. Chiêu nào cũng có hình báo trước trên sàn và vòng đếm trên đầu trùm: đỏ là né, vàng là đỡ được, xanh là chỗ an toàn
- Lính nhớ cách bạn hay dùng rồi mang đồ khắc chế, có cảnh sát nhận phong bì, lính khiên, xạ thủ, đồ tể, y tá
- Lén lút hoặc nổ súng: túm người làm lá chắn, giấu xác, trốn vào tủ
- Lối sát thủ thầm lặng: cải trang, giả vờ làm việc, bỏ thuốc vào ấm trà, bật đài dụ lính, dàn cảnh tai nạn
- Mười một món vũ khí, trong đó có mã tấu, kim châm, nỏ, súng ổ quay, chảo gang đỡ đạn, súng bắn đinh, dây móc và dùi cui điện. Tuyệt chiêu tung ra khi nồi nước sôi
- Kết liễu bằng đồ vật trong màn, bẫy bắn từ xa và hơn một trăm đòn, đòn nào không thích thì tắt được
- Khách sạn kiểu roguelike: ba khu, sơ đồ rẽ nhánh, năm hệ bùa ghép với nhau, quầy hàng, phòng lạ, lính mang bùa, đồ ám, vũ khí thành tinh, bóng của lượt trước, tầng có luật lạ, bàn thờ nâng cấp giữ mãi, bốn nhân vật chơi được
- Tám đêm phụ, mỗi đêm một luật: lẻn, càn quét, trà trộn, cố thủ, đi xuyên tàu, thắp đèn trong kho tối, vác đồ khỏi tiệm cầm, tay bo trong nhà tắm hơi
- Đấu tám trùm liên tiếp, thử thách mỗi ngày
- Cơ thể ngã theo va chạm thật: bị quật ngã rồi bò dậy, ngã trúng nhau đổ dây chuyền, vắt lên thùng, bị ghim lên tường
- Lính có việc riêng lúc rảnh, có chuột, chim, bướm đêm, đèn đung đưa khi có nổ
- Xem lại cả màn như phim, cây kỹ năng bốn nhánh, chế độ chụp ảnh, căn cứ đổi ngoại hình và trang phục
- Phụ đề tiếng Việt, lồng tiếng Anh

## Cách chơi

| Việc | Điện thoại | Máy tính |
| --- | --- | --- |
| Đi | Cần trái | W A S D |
| Bắn | Nút Bắn, tự ngắm | Chuột |
| Rón rén | Nút Rón rén | Shift |

Các nút còn lại có trong game, mục **Cách chơi**.

## Chạy trên máy

Game nạp nhiều file nên cần một máy chủ web nhỏ, mở thẳng `index.html` có thể không chạy đủ.

```
python3 -m http.server 8000
```

Rồi mở `http://localhost:8000`.

## Cấu trúc

- `index.html`: trang game và giao diện
- `js/`: toàn bộ mã, lưới nhân vật và cốt truyện
- `lib/`: Three.js và ảnh da, mắt, vải
- `vo/`: tiếng nói

Tiến trình chơi lưu trong trình duyệt của từng máy. Xoá dữ liệu trình duyệt là mất, trừ khi đã lấy mã sao lưu trong game.

Phần nguồn dùng lại của người khác được ghi trong [CREDITS.md](CREDITS.md).
