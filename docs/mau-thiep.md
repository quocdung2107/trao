# Mẫu thiệp lễ hội

Mẫu lễ hội dùng chung một engine (`src/features/invitations/templates/festive/`). Mỗi mẫu chỉ là dữ liệu.

## Cách mẫu được dựng

- **14 mẫu đầu** (`presets.ts`, `LEGACY`): viết tay từng mẫu. Khóa của chúng đang nằm trong thiệp của khách, không đổi.
- **Mẫu ghép** (`recipes.ts`): mỗi mẫu là một dòng chọn sẵn các phần dùng chung:
  - bảng màu (`palettes.ts`), cặp font (`type-pairings.ts`, font tải ở `fonts.ts`),
  - kiểu bìa, kiểu album (`album.tsx`, `album-styles.tsx`), hiệu ứng chữ (`typography.tsx`, `signature.tsx`),
  - hạt rơi (`particles.tsx`), còn họa tiết, nhạc và câu chữ mặc định lấy theo dịp (`OCCASIONS`).
- **Tùy chỉnh của chủ thiệp** (`customize.ts`): chọn một mẫu rồi đổi từng phần; lưu trong `content.style`
  (jsonb, không cần migration). Phần trống hoặc lạ thì dùng phần của mẫu.

Thêm mẫu: thêm một dòng vào `ROWS` trong `recipes.ts`, rồi chạy `pnpm check:templates`.

## Kiểm tra tự động (`pnpm check:templates`, chạy trong CI)

Mỗi chủ đề có 20 đến 30 mẫu; 14 khóa mẫu đầu còn nguyên; khóa không trùng; trong một chủ đề không có hai mẫu
trùng cả bảng màu, cặp font và album; bìa hợp chủ đề; mọi bảng màu dùng chung đạt tương phản WCAG AA
(chữ 4.5:1, chữ lớn và nút 3:1); tùy chỉnh lạ bị bỏ qua.

## Font viết tay và tiếng Việt

Mọi font trong `fonts.ts` có bộ chữ `vietnamese` của Google Fonts (giấy phép SIL OFL) và đã được kiểm tra
(22/12/2026) đủ 134 chữ cái có dấu và chữ đ. Đã loại vì khó đọc tên người Việt dù đủ dấu: Ballet, Babylonica,
Fleur De Leah, Cherish, Puppies Play, Passions Conflict, WindSong, Kolker Brush, Ms Madi.
Thêm font mới: kiểm tra đủ dấu, xem thử với một tên có nhiều dấu chồng (vd "Nguyễn Thị Thuỷ & Trần Đức Hưởng").

## Album ảnh

| Kiểu | Cách xem |
|---|---|
| `stack` Xếp chồng | Vuốt ảnh trên cùng sang bên |
| `flow` Vòng xoay 3D | Vuốt ngang, ảnh giữa nổi lên |
| `story` Story | Chạm trái/phải, giữ để dừng |
| `bento` Lưới ghép | Ô to nhỏ hiện dần khi cuộn tới |
| `scrap` Sổ tay | Polaroid rơi xuống bàn gỗ (tối đa 8 ảnh, ảnh thứ 8 ghi "+n") |
| `reel` Cuộn phim | Hai dải phim chạy ngược chiều |
| `book` Lật sách | Chạm để lật trang |
| `polaroid`, `arch`, `film`, `plain` | Băng ngang vuốt (kiểu cũ) |

Mọi kiểu: không thư viện ngoài, chỉ transform/opacity, tự chạy khi trong màn hình và dừng khi khách chạm,
đứng yên khi giảm chuyển động, chạm ảnh để phóng to.

## Hiệu ứng chữ

- `letters`: tiêu đề hiện từng ký tự (tách theo grapheme để giữ dấu).
- `ink`: thêm lời nhắn viết tay "mực chảy" (mặt nạ quét từng từ, cả đoạn tối đa 6 giây).
- `sign`: tiêu đề và lời chào cuối "ký tên" bằng SVG `<text>` (nét viền, quét, đổ mực); tên dài hơn 30 ký tự
  dùng `letters` bằng chữ viết tay. Chạy đúng mọi font vì dùng chính font chứ không dùng nét vẽ riêng.
