# Ngày thứ 49

Game web 3D bắn súng góc nhìn từ trên xuống, có lén lút, kể chuyện báo thù. Chạy thẳng trong trình duyệt, không cần cài gì.

> **Dành cho người từ 18 tuổi.** Game có bạo lực và máu cách điệu kiểu sơn mài. Mức máu và phần đứt lìa chỉnh hoặc tắt được trong Cài đặt.

## Trong game có gì

- Chín đêm ở Cảng Vọng, tám trùm, ba kết thúc. Mỗi đêm có khu sau dựng lại theo từng lần chơi, tường tự dời chỗ giữa màn
- Lén lút hoặc nổ súng: túm người làm lá chắn, giấu xác, trốn vào tủ
- Lối sát thủ thầm lặng: cải trang, giả vờ làm việc, bỏ thuốc vào ấm trà, bật đài dụ lính, dàn cảnh tai nạn, tám hợp đồng và năm sao mỗi đêm
- Kết liễu bằng đồ vật trong màn, bẫy bắn từ xa và hơn tám mươi đòn để sưu tầm
- Khách sạn nhiều tầng với sáu kiểu bố cục, chọn cửa thang, nghỉ giữa chừng chơi tiếp được; đấu tám trùm liên tiếp, thử thách mỗi ngày
- Xem lại cả màn như phim, cây kỹ năng, chế độ chụp ảnh, căn cứ đổi ngoại hình và trang phục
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
