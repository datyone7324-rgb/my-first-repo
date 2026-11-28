-- Tạo RemoteEvent dùng chung và gửi thông báo tới client.

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local folder = Instance.new("Folder")
folder.Name = "Remotes"

local notifyEvent = Instance.new("RemoteEvent")
notifyEvent.Name = "Notify"
notifyEvent.Parent = folder

local jumpscareEvent = Instance.new("RemoteEvent")
jumpscareEvent.Name = "Jumpscare"
jumpscareEvent.Parent = folder

folder.Parent = ReplicatedStorage

local Net = {}

-- kind: "info" (mặc định), "success", "warning", "danger". Quyết định màu vạch của thông báo.
function Net.notify(player, text, kind)
	if player.Parent then
		notifyEvent:FireClient(player, text, kind or "info")
	end
end

function Net.jumpscare(player)
	if player.Parent then
		jumpscareEvent:FireClient(player)
	end
end

return Net
