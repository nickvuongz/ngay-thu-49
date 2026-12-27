# Ngày thứ 49

Game web 3D bắn súng góc nhìn từ trên xuống, có lén lút, kể chuyện báo thù. Chạy thẳng trong trình duyệt, không cần cài gì.

> **Dành cho người từ 18 tuổi.** Game có bạo lực và máu cách điệu kiểu sơn mài. Mức máu và phần đứt lìa chỉnh hoặc tắt được trong Cài đặt.

## Trong game có gì

- Chín đêm ở Cảng Vọng, tám trùm, ba kết thúc. Đêm đã qua mà chơi lại thì phòng ốc xây mới hết: số phòng, lối đi, chỗ để chìa, đường tuần tra
- Lén lút hoặc nổ súng: túm người làm lá chắn, giấu xác, trốn vào tủ
- Lối sát thủ thầm lặng: cải trang, giả vờ làm việc, bỏ thuốc vào ấm trà, bật đài dụ lính, dàn cảnh tai nạn
- Bảy món vũ khí, trong đó có mã tấu, kim châm, nỏ và súng ổ quay. Tuyệt chiêu tung ra khi nồi nước sôi
- Kết liễu bằng đồ vật trong màn, bẫy bắn từ xa và hơn chín mươi đòn, đòn nào không thích thì tắt được
- Khách sạn kiểu roguelike: ba khu, sơ đồ rẽ nhánh, năm hệ bùa ghép với nhau, quầy hàng, phòng lạ, lính mang bùa, bàn thờ nâng cấp giữ mãi, bốn nhân vật chơi được
- Đấu tám trùm liên tiếp, thử thách mỗi ngày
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
