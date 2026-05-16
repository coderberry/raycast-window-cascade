local DEFAULTS = {
    offset       = 36,
    startX       = 40,
    startY       = 60,
    rightMargin  = 20,
    bottomMargin = 40,
    minWidth     = 600,
    minHeight    = 400,
}

local function cascadeWindowsMaxSharedWidth(opts)
    opts = opts or {}
    local offset       = opts.offset       or DEFAULTS.offset
    local startX       = opts.startX       or DEFAULTS.startX
    local startY       = opts.startY       or DEFAULTS.startY
    local rightMargin  = opts.rightMargin  or DEFAULTS.rightMargin
    local bottomMargin = opts.bottomMargin or DEFAULTS.bottomMargin
    local minWidth     = opts.minWidth     or DEFAULTS.minWidth
    local minHeight    = opts.minHeight    or DEFAULTS.minHeight

    local screen = hs.screen.mainScreen()
    local frame = screen:frame()

    local x0 = frame.x + startX
    local y0 = frame.y + startY

    local windows = {}
    for _, win in ipairs(hs.window.visibleWindows()) do
        if win:isStandard() and win:isVisible() then
            table.insert(windows, win)
        end
    end

    local count = #windows
    if count == 0 then return end

    local totalCascadeOffset = (count - 1) * offset
    local width = frame.x + frame.w - x0 - rightMargin - totalCascadeOffset
    local height = frame.y + frame.h - y0 - bottomMargin - totalCascadeOffset

    width = math.max(width, minWidth)
    height = math.max(height, minHeight)

    for i, win in ipairs(windows) do
        local x = x0 + ((i - 1) * offset)
        local y = y0 + ((i - 1) * offset)
        win:setFrame({ x = x, y = y, w = width, h = height })
    end
end

hs.hotkey.bind({ "cmd", "alt", "ctrl" }, "C", function()
    cascadeWindowsMaxSharedWidth()
end)

hs.urlevent.bind("cascadewindows", function(_eventName, params)
    params = params or {}
    cascadeWindowsMaxSharedWidth({
        offset       = tonumber(params.offset),
        startX       = tonumber(params.startX),
        startY       = tonumber(params.startY),
        rightMargin  = tonumber(params.rightMargin),
        bottomMargin = tonumber(params.bottomMargin),
        minWidth     = tonumber(params.minWidth),
        minHeight    = tonumber(params.minHeight),
    })
end)
