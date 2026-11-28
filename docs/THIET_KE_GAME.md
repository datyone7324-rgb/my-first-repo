# DON'T CAST A SHADOW — Tài liệu thiết kế

Tên tiếng Việt: **Đừng Để Lộ Bóng**. Đây là tên tạm. Các lựa chọn khác: *Shadow on the Water*, *Keep to the Dark*.

Cập nhật: 28/11/2026. Prototype trong repo này làm 4 phòng đầu (xem `README.md`).

## 1. Ý tưởng trong một câu

Bạn và tối đa 3 người bạn mắc kẹt trong một con tàu chìm ngập nửa nước. Dưới nước có một sinh vật chỉ nhìn lên trên. Nó thấy **bóng của bạn in trên mặt nước** khi bạn đi dưới ánh đèn. Muốn sống thì phải đi trong bóng tối.

Tên game nói luôn luật chơi: đừng để lộ bóng.

## 2. Khác gì DONT SPLASH

| | DONT SPLASH | Game này |
| --- | --- | --- |
| Bối cảnh | Hồ bơi liminal (Poolrooms), xanh ngọc, sáng đều | Tàu chìm: khoang hàng gỉ sét, nước đục, tối, chỉ có vài ngọn đèn |
| Quái phát hiện bằng | Âm thanh (tiếng nước bắn) | Ánh sáng: bóng người in trên mặt nước |
| Người chơi kiểm soát | Cách nhảy, tiếp đất | Đường đi qua chỗ sáng/tối, tắt đèn, thời điểm nhảy |
| Mồi nhử | Ném sỏi, chai tạo tiếng | Ném mảnh gỗ xuống vùng sáng, bóng của nó dụ quái |
| Làm choáng | Pháo sáng | Bóng đèn magie (chói mắt quái) |
| Hình quái | Đầu trùm, một mắt cam | Thân dẹt như cá đuối, lưng có nhiều mắt nhìn lên, mắt đổi màu theo trạng thái |
| Màn kết | Mở van, nước dâng, chạy ra hành lang sáng | Mở van làm đèn báo động bật, nước dâng, leo cầu thang lên boong |

Điểm hay của luật ánh sáng: người chơi **nhìn thấy** được nguy hiểm (luồng đèn) và có thể lập kế hoạch, thay vì chỉ cầu may khi nhảy. Bóng người hiện trên mặt nước cũng là hình ảnh dễ nhận ra trên thumbnail và video ngắn.

## 3. Luật cốt lõi

1. Mỗi ngọn đèn chiếu một hình nón ánh sáng xuống.
2. Nếu bạn đứng trong hình nón đó và **phía sau lưng bạn (theo hướng ánh sáng) là mặt nước**, bóng của bạn in trên nước. Quái thấy ngay.
3. Đứng trên thùng hàng hoặc sàn thì bóng rơi lên thùng, **an toàn** ngay cả khi đứng dưới đèn. Nguy hiểm là lúc **nhảy qua khe nước** dưới ánh đèn.
4. Đèn bị vật che (chồng thùng cao) thì phía sau là vùng tối, an toàn.
5. Rơi xuống nước: bị chậm, phải lội đến thang ở bến. Ở dưới nước trong vùng sáng thì quái thấy ngay. Ở dưới nước trong bóng tối thì quái không thấy, nhưng nếu nó bơi sát (5 stud) vẫn tóm được.
6. Trên màn hình: dòng chữ đỏ báo "bóng của bạn đang in trên mặt nước", và một vệt bóng đen hiện trên nước cho mọi người cùng thấy. Viền màn hình đỏ dần khi quái lại gần.

## 4. Quái vật: "Kẻ Nhìn Lên" (The Watcher Below)

Thân dẹt, sẫm màu, bơi sát dưới mặt nước. Lưng có 8 con mắt phát sáng, nhìn xuyên qua làn nước đục. Màu mắt cho người chơi biết nó đang làm gì:

| Trạng thái | Màu mắt | Hành vi |
| --- | --- | --- |
| Lảng vảng | Trắng ngà | Bơi chậm (6 stud/s) tới điểm ngẫu nhiên |
| Săn | Đỏ | Lao tới bóng gần nhất. Gần hơn 10 stud thì vồ (32 stud/s) |
| Tìm kiếm | Cam | Mất dấu, xoay vòng 3 giây ở điểm cuối cùng thấy bóng |
| Choáng | Xám | Bị bóng đèn magie làm chói, đứng yên 5 giây |

- Tóm người chơi khi tới sát bóng của họ (4.5 stud) và người đó ở trong tầm 14 stud.
- Bị tóm: cảnh hù (màn hình đen, chi chít mắt mở to, rung, chớp đỏ), không có máu me. Người chơi bị giữ ở mặt nước 25 giây. Đồng đội giữ E 3 giây để kéo lên, hoặc dùng Dây kéo từ xa 25 stud. Hết giờ thì bị loại và về sảnh.
- Sau khi tóm, quái nghỉ 4 giây (không săn) để đồng đội có cơ hội cứu.

## 5. Map: 9 phòng của con tàu

Mỗi phòng chỉ thêm **một** cơ chế mới. Prototype có 4 phòng đầu. Phòng 5–9 để dành cho bản cập nhật.

| # | Phòng | Cơ chế mới | Trạng thái |
| --- | --- | --- | --- |
| 1 | Khoang hàng | Thùng hàng nổi, đèn cố định, chồng thùng cao che sáng. Nhặt mảnh gỗ ở bến | Đã làm |
| 2 | Hành lang đèn lắc | Đèn treo đung đưa qua lại, vùng sáng di chuyển. Phải canh nhịp | Đã làm |
| 3 | Phòng cầu dao | Cả phòng sáng. Hai nhóm đèn (đỏ, xanh), mỗi nhóm có cầu dao tắt 8 giây. Có cầu dao thứ hai ở đảo giữa phòng | Đã làm |
| 4 | Buồng máy | Tìm và mở 2 van (vị trí ngẫu nhiên). Mở van làm đèn báo động nháy. Mở đủ 2 van thì cửa thoát mở, nước dâng, đèn báo động sáng liên tục, chạy lên cầu thang | Đã làm (màn kết của bản đầu) |
| 5 | Phòng giặt | Khăn trải giường treo trên dây che sáng, nhưng gió từ lỗ thủng thổi chúng bay lệch | Ý tưởng |
| 6 | Hành lang nghiêng | Tàu nghiêng, ván trượt dần về một phía rồi rơi | Ý tưởng |
| 7 | Phòng ăn | Phải cầm theo một chiếc đèn bão để mở cửa. Người cầm đèn thì luôn bị lộ bóng, cả nhóm phải che chắn cho họ | Ý tưởng |
| 8 | Kho lạnh | Mặt nước đóng băng từng mảng. Băng nứt nếu đứng quá 2 giây. Băng trong suốt nên bóng vẫn lộ | Ý tưởng |
| 9 | Đài chỉ huy | Đèn pha quay vòng như hải đăng quét cả phòng. Kéo cần để quay đèn pha ra biển | Ý tưởng |

Khi đủ 9 phòng, màn kết (mở van, nước dâng) chuyển sang phòng 9.

## 6. Dụng cụ

| Dụng cụ | Cách có | Tác dụng |
| --- | --- | --- |
| Mảnh gỗ | Nhặt miễn phí ở bến phòng 1, 2 (tối đa 3) | Ném ra trước mặt. Rơi xuống chỗ có đèn thì bóng của nó dụ quái trong 8 giây. Ném vào chỗ tối thì vô dụng |
| Bóng đèn magie | 200 xu, 2 lần dùng | Làm mọi quái trong 30 stud choáng 5 giây |
| Dây kéo | 120 xu/lần | Kéo đồng đội bị tóm lên từ xa 25 stud |

Nâng cấp (bản sau, 3 cấp, cấp 1 giá 150 xu): ném gỗ xa hơn, mảnh gỗ nổi lâu hơn, đèn magie bán kính lớn hơn, kéo người nhanh hơn.

## 7. Độ khó

| Độ khó | Quái mỗi phòng | Tốc độ săn | Thưởng khi thoát | Mở khóa |
| --- | --- | --- | --- | --- |
| Dễ | 1 | 14 (chậm hơn người chơi) | 40 xu | Mặc định |
| Thường | 2 | 18 | 100 xu | Mặc định |
| Khó | 3 | 22 | 220 xu | Thắng Thường 2 lần |

Không thoát được vẫn nhận 10 xu. Mỗi lần kéo đồng đội lên được thêm 15 xu khi thoát.

## 8. Ngẫu nhiên mỗi lượt

- Phòng 1, 2, 3, 4: đường thùng/ván được sinh lại mỗi lượt (luôn có ít nhất một đường đi được, cộng thêm các nhánh cụt).
- Phòng 1: vị trí đèn và chồng thùng che sáng.
- Phòng 2: nhịp và biên độ lắc của từng đèn.
- Phòng 3: đèn nào thuộc nhóm đỏ, đèn nào thuộc nhóm xanh.
- Phòng 4: 2 van nằm ở 2 trong 4 vị trí có thể, bên trái hoặc phải.

## 9. Kiếm tiền

Theo mô hình của DONT SPLASH: mọi thứ đều cày được bằng xu, Robux chỉ để đi nhanh hơn.

| Game Pass | Robux (đề xuất) | Tác dụng |
| --- | --- | --- |
| Dây kéo vĩnh viễn | 35 | Có Dây kéo không giới hạn mỗi lượt (đã có trong code) |
| x2 Xu | 99 | Nhân đôi xu nhận được (đã có trong code) |
| Ô dụng cụ thêm | 89 | Mang thêm một loại dụng cụ (bản sau) |
| Max một nâng cấp | 75 mỗi loại | Đưa một nâng cấp lên cấp 3 ngay (bản sau) |
| Gói Giáng Sinh | 79 | x2 xu đến 31/12, đèn dây kim tuyến trang trí cho đèn của cả nhóm (vĩnh viễn) |

Hôm nay là 28/11/2026. Nếu ra mắt trước 20/12 thì kịp bán gói Giáng Sinh, giống cách DONT SPLASH ăn theo Halloween.

## 10. Lộ trình

| Mốc | Nội dung |
| --- | --- |
| Tuần 1 | Hoàn thiện prototype 4 phòng: model quái riêng, âm thanh, hiệu ứng nước, icon và thumbnail. Chơi thử với 2–4 người |
| Ra mắt | 4 phòng, 3 độ khó, 3 dụng cụ, 2 Game Pass |
| Ra mắt + 1 tuần | Thêm phòng 5–7, nâng cấp, gói Giáng Sinh |
| Ra mắt + 2–3 tuần | Phòng 8–9, chế độ vô tận có bảng xếp hạng (bao nhiêu phòng ngẫu nhiên vượt được) |

## 11. Thumbnail và video

- Khung hình gợi ý: nhân vật đang nhảy giữa hai thùng hàng, một luồng đèn vàng chiếu từ trên xuống, bóng đen của nhân vật in rõ trên mặt nước xanh rêu, ngay dưới bóng là 8 con mắt đỏ đang trồi lên.
- Màu chủ đạo: xanh rêu đậm của nước, vàng ấm của đèn, đỏ của mắt quái. Khác hẳn tông xanh ngọc của các game hồ bơi.
- Khoảnh khắc hợp với TikTok/Shorts: cả nhóm chờ đèn lắc qua rồi cùng nhảy; một người lỡ nhảy sớm và bóng in lên nước; màn nước dâng cuối cùng với đèn báo động nháy đỏ.

## 12. Những thứ cần tự làm trước khi ra mắt

- Model quái (prototype đang ghép từ khối cơ bản), icon, thumbnail.
- Âm thanh: tiếng hù, tiếng van rít, tiếng báo động, tiếng nước. Điền ID vào `src/shared/Config.luau`.
- Tạo Game Pass trên Roblox rồi điền ID vào `Config.GamePasses`.
- Không dùng chữ "DONT SPLASH", hình ảnh hay model của game đó ở bất kỳ đâu.
