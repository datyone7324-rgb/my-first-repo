-- Bộ màu, font, khoảng cách dùng chung cho giao diện (HUD) và biển báo trong map.
-- Hướng thiết kế: ánh đèn trong lòng tàu gỉ sét. Nền đen xanh, viền đồng thau,
-- vàng đèn cho thông tin chính, đỏ CHỈ dùng cho nguy hiểm, xanh nước cho trạng thái an toàn.

local Theme = {}

Theme.Color = {
	Ink = Color3.fromRGB(10, 13, 15), -- nền thẻ
	InkRaised = Color3.fromRGB(20, 25, 27), -- nền phần tử bên trong thẻ
	Brass = Color3.fromRGB(200, 162, 106), -- viền
	Text = Color3.fromRGB(238, 230, 214),
	TextMuted = Color3.fromRGB(156, 151, 140),
	Lamp = Color3.fromRGB(255, 206, 128), -- thông tin chính, xu
	Danger = Color3.fromRGB(255, 78, 60),
	Safe = Color3.fromRGB(122, 190, 178),
	Success = Color3.fromRGB(134, 214, 152),
	Warning = Color3.fromRGB(255, 170, 72),
}

-- Font.new không báo lỗi nếu font chưa tải được, Roblox tự dùng font dự phòng.
Theme.Font = {
	Display = Font.new("rbxasset://fonts/families/Oswald.json", Enum.FontWeight.Bold),
	Label = Font.new("rbxasset://fonts/families/Oswald.json", Enum.FontWeight.Medium),
	Body = Font.new("rbxasset://fonts/families/BuilderSans.json", Enum.FontWeight.Medium),
	BodyBold = Font.new("rbxasset://fonts/families/BuilderSans.json", Enum.FontWeight.Bold),
}

Theme.TextSize = {
	Caption = 14,
	Body = 17,
	Title = 22,
	Display = 30,
}

Theme.Radius = UDim.new(0, 10)
Theme.StrokeTransparency = 0.55

-- Màu vạch bên trái của thông báo theo loại.
Theme.ToastAccent = {
	info = Theme.Color.Brass,
	success = Theme.Color.Success,
	warning = Theme.Color.Warning,
	danger = Theme.Color.Danger,
}

return Theme
