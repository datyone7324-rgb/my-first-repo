-- Mọi con số cân bằng game nằm ở đây. Đổi số ở đây, không cần sửa code khác.

local Config = {}

Config.GameName = "DON'T CAST A SHADOW"
Config.GameNameVi = "Đừng Để Lộ Bóng"

Config.Lobby = {
	Origin = Vector3.new(0, 300, 0),
}

Config.Party = {
	MaxSize = 4,
	Countdown = 8, -- giây chờ trên bục trước khi vào game
}

Config.Difficulties = {
	Easy = {
		Order = 1,
		DisplayName = "Dễ",
		Monsters = 1, -- số quái mỗi phòng
		HuntSpeed = 14, -- người chơi chạy 16
		Reward = 40,
		RequiredNormalWins = 0,
		Color = Color3.fromRGB(96, 176, 120),
	},
	Normal = {
		Order = 2,
		DisplayName = "Thường",
		Monsters = 2,
		HuntSpeed = 18,
		Reward = 100,
		RequiredNormalWins = 0,
		Color = Color3.fromRGB(214, 170, 72),
	},
	Hard = {
		Order = 3,
		DisplayName = "Khó",
		Monsters = 3,
		HuntSpeed = 22,
		Reward = 220,
		RequiredNormalWins = 2,
		Color = Color3.fromRGB(200, 72, 64),
	},
}

-- Kích thước một phòng (stud). Trục Z chạy từ bến đầu tới bến cuối.
Config.Room = {
	Length = 90,
	Width = 40,
	DockLength = 10,
	WaterSurface = 8,
	DeckTop = 10, -- mặt trên của bến và thùng hàng
	Ceiling = 30,
	LampHeight = 24,
	RoundSpacing = 600, -- khoảng cách giữa các map khi nhiều nhóm chơi cùng lúc
}

Config.Lamp = {
	Angle = 70,
	Range = 32,
	Brightness = 3,
}

Config.Player = {
	WalkSpeed = 16,
	WaterSpeed = 8,
	JumpPower = 50,
}

Config.Monster = {
	LurkSpeed = 6,
	LungeSpeed = 32,
	LungeRange = 10, -- gần bóng hơn khoảng này thì vồ
	GrabRange = 4.5, -- tới sát bóng trong khoảng này thì tóm
	GrabReach = 14, -- người chơi phải ở trong khoảng này tính từ quái
	TouchRange = 5, -- người đang ở dưới nước, kể cả trong tối
	SearchTime = 3,
	ForgetTime = 6,
	GrabCooldown = 4,
	StunTime = 5,
}

Config.Downed = {
	Duration = 25,
	RescueHold = 3,
	RescueDistance = 10,
	RopeRange = 25,
}

Config.Breaker = {
	OffTime = 8,
}

Config.Flood = {
	RiseSpeed = 0.35,
	MaxSurface = 16,
	AlarmTime = 3,
}

Config.Items = {
	Driftwood = {
		DisplayName = "Mảnh gỗ",
		MaxCarry = 3,
		DecoyTime = 8,
		ThrowSpeed = 42,
	},
	Flash = {
		DisplayName = "Bóng đèn magie",
		Price = 200,
		Uses = 2,
		Radius = 30,
	},
	Rope = {
		DisplayName = "Dây kéo",
		Price = 120,
	},
}

Config.Rewards = {
	Consolation = 10,
	RescueBonus = 15,
}

-- Tạo Game Pass trên trang Creator Dashboard rồi điền ID vào đây. 0 = chưa có.
Config.GamePasses = {
	DoubleCoins = 0,
	PermanentRope = 0,
}

Config.DataStoreName = "DontCastAShadow_PlayerData_v1"

-- Điền asset ID dạng "rbxassetid://123456". Để trống thì không phát.
Config.SoundIds = {
	Jumpscare = "",
}

return Config
