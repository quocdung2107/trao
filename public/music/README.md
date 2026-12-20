# Nhạc nền thiệp

| File | Giai điệu | Nguồn gốc giai điệu |
|---|---|---|
| `lo-suoi.mp3` | Jingle Bells (điệp khúc) | J. Pierpont, 1857. Phạm vi công cộng. |
| `dem-thanh.mp3` | Silent Night (Đêm Thánh vô cùng) | F. X. Gruber, 1818. Phạm vi công cộng. |
| `gala.mp3` | We Wish You a Merry Christmas | Dân ca Anh. Phạm vi công cộng. |
| `canon.mp3` | Canon cung Rê (vòng hợp âm và giai điệu chính) | J. Pachelbel, thế kỷ 17. Phạm vi công cộng. |
| `ru-con.mp3` | Wiegenlied (Ru con), Op. 49 số 4 | J. Brahms, 1868. Phạm vi công cộng. |
| `xuan.mp3` | Xuân (ngũ cung) | TRAO tự sáng tác, 2026. |
| `trang-ram.mp3` | Trăng rằm (ngũ cung La thứ) | TRAO tự sáng tác, 2026. |

Bản ghi âm do TRAO tự tổng hợp bằng `scripts/music/synth.py` (không dùng mẫu âm thanh của bên thứ ba),
nên không có chủ sở hữu bản ghi nào khác. Tạo lại: `python3 scripts/music/synth.py public/music [tên bài ...]` (cần numpy, ffmpeg).

Thêm bài mới: chỉ dùng giai điệu đã hết bảo hộ hoặc nhạc có giấy phép rõ ràng (vd Pixabay), ghi nguồn và ngày tải vào bảng này,
rồi khai báo trong `src/features/invitations/templates/festive/music.ts`.
