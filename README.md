# DON'T CAST A SHADOW (Đừng Để Lộ Bóng)

Prototype game Roblox: obby kinh dị chơi nhóm 1–4 người trong một con tàu chìm. Dưới nước có một sinh vật chỉ nhìn lên trên. Nó thấy **bóng của bạn in trên mặt nước** khi bạn đi dưới ánh đèn.

Tài liệu thiết kế đầy đủ (luật, quái, 9 phòng, kiếm tiền, lộ trình): [`docs/THIET_KE_GAME.md`](docs/THIET_KE_GAME.md).

## Prototype có gì

- Sảnh chờ: 3 bục độ khó (Dễ, Thường, Khó). Đứng lên bục để lập nhóm tối đa 4 người, đếm ngược 8 giây. Khó mở sau khi thắng Thường 2 lần.
- 4 phòng, mỗi phòng thêm một cơ chế:
  1. **Khoang hàng**: thùng hàng giữa nước, đèn cố định, chồng thùng cao che sáng.
  2. **Hành lang đèn lắc**: đèn đung đưa, vùng sáng di chuyển.
  3. **Phòng cầu dao**: cả phòng sáng, ngắt nhóm đèn đỏ hoặc xanh trong 8 giây.
  4. **Buồng máy**: mở 2 van, nước dâng, đèn báo động bật, chạy lên cầu thang để thoát.
- Quái "Kẻ Nhìn Lên": lảng vảng, săn, tìm kiếm, bị choáng. Màu mắt cho biết trạng thái.
- Bị tóm: cảnh hù, chờ đồng đội giữ E 3 giây để kéo lên (25 giây trước khi bị loại).
- Dụng cụ: mảnh gỗ (mồi nhử, nhặt miễn phí), bóng đèn magie (làm choáng), dây kéo (cứu từ xa).
- Xu lưu bằng DataStore. Quầy mua dụng cụ ở sảnh. Hỗ trợ sẵn 2 Game Pass (x2 xu, dây kéo vĩnh viễn).
- Map sinh ngẫu nhiên mỗi lượt. Nhiều nhóm có thể chơi cùng lúc trên một server, mỗi nhóm một map riêng.

Toàn bộ map được dựng bằng code, nên không cần file `.rbxl` nào ngoài source.

## Bản chơi trên trình duyệt

`web/index.html` là một bản làm lại của game, nhìn từ trên xuống, chơi một người với 3 mạng. Bản này giữ luật bóng, 4 phòng và quái giống bản Roblox. Mở file bằng trình duyệt là chơi được, không cần cài gì. Điều khiển bằng bàn phím (W A S D, Space, E, F, Q) hoặc cần điều khiển và nút trên màn hình cảm ứng.

## Chạy thử trong Roblox Studio

### Cách đơn giản nhất (không cần biết code)

1. Cài [Roblox Studio](https://create.roblox.com/) và đăng nhập.
2. Tải file `DontCastAShadow.rbxlx` trong repo này về máy.
3. Mở file đó bằng Roblox Studio (File > Open from File).
4. Bấm nút **Play** ở thanh trên cùng.
5. Nếu có lỗi: vào View > Output, copy các dòng chữ đỏ và gửi cho Claude để sửa.

File `DontCastAShadow.rbxlx` được tạo từ code bằng lệnh `python3 tools/build_place.py`. Mỗi lần sửa code, chạy lại lệnh này để cập nhật file.

### Cách dành cho lập trình viên (Rojo)

Cần [Rokit](https://github.com/rojo-rbx/rokit) (hoặc cài thẳng [Rojo](https://rojo.space) 7.4) và plugin Rojo trong Studio.

Cài Rojo theo phiên bản ghi trong `rokit.toml`:

```bash
rokit install
```

**Cách 1: build ra file place rồi mở bằng Studio**

```bash
rojo build -o DontCastAShadow.rbxlx
```

Mở `DontCastAShadow.rbxlx` bằng Roblox Studio rồi bấm Play.

**Cách 2: đồng bộ trực tiếp khi đang sửa code**

```bash
rojo serve
```

Trong Studio, mở một place trống, bấm Connect trong plugin Rojo. Với cách này, vào Lighting đặt `Technology` thành `Future` bằng tay (plugin không ghi được thuộc tính này).

**Chơi thử nhiều người**: Studio > Test > Clients and Servers, chọn 2–4 người chơi.

**Lưu xu giữa các lần chơi trong Studio**: publish place lên Roblox, rồi bật Game Settings > Security > Enable Studio Access to API Services. Nếu không bật, game vẫn chạy nhưng xu chỉ lưu tạm.

## Cấu trúc code

| File | Việc |
| --- | --- |
| `src/shared/Config.luau` | Mọi con số cân bằng game, ID Game Pass, ID âm thanh |
| `src/server/Main.server.luau` | Khởi động: ánh sáng, sảnh, vòng lặp các lượt chơi |
| `src/server/Lobby.luau` | Sảnh, bục lập nhóm, quầy mua đồ |
| `src/server/Round.luau` | Một lượt chơi: dựng map, quét bóng, bị tóm, cứu, thoát, trả thưởng |
| `src/server/ShadowSensor.luau` | Luật cốt lõi: có bóng in trên mặt nước hay không |
| `src/server/Monster.luau` | Quái vật và trạng thái của nó |
| `src/server/MapBuilder.luau` | Hàm dựng vỏ phòng, nước, đèn, thùng hàng, biển báo |
| `src/server/Rooms/*.luau` | 4 phòng, mỗi file một phòng |
| `src/server/Items.luau` | Tool cho dụng cụ |
| `src/server/PlayerData.luau` | DataStore, Game Pass |
| `src/client/Hud.client.luau` | Giao diện: cảnh báo lộ bóng, viền đỏ, vệt bóng trên nước, cảnh hù, thông báo |

## Thêm một phòng mới

1. Tạo `src/server/Rooms/TenPhong.luau` với hàm `build(ctx)`. Xem `Rooms/SwingingLamps.luau` làm mẫu: dựng thùng bằng `MapBuilder.pathGrid` + `MapBuilder.layoutGrid`, thêm đèn bằng `MapBuilder.lamp`, trả về bảng có hàm `update(dt, now)` nếu phòng có thứ chuyển động.
2. Thêm phòng vào danh sách `ROOM_MODULES` trong `src/server/Round.luau`. Phòng cuối cùng phải có cửa thoát (hiện là `EngineRoom`).

## Việc cần làm trước khi ra mắt

- Model quái riêng (hiện ghép từ khối cơ bản), icon, thumbnail.
- Âm thanh: điền ID vào `Config.SoundIds`.
- Tạo Game Pass và điền ID vào `Config.GamePasses`.
- Chơi thử để chỉnh tốc độ quái, khoảng cách nhảy, thời gian ngắt cầu dao trong `Config.luau`.
