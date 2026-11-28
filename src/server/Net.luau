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

function Net.notify(player, text)
	if player.Parent then
		notifyEvent:FireClient(player, text)
	end
end

function Net.jumpscare(player)
	if player.Parent then
		jumpscareEvent:FireClient(player)
	end
end

return Net
