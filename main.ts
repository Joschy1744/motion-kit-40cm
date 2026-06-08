input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    fahren = 1
})
input.onButtonEvent(Button.B, input.buttonEventClick(), function () {
    fahren = 0
})
let fahren = 0
fahren = 0
basic.showString("Drücke A", 150)
basic.forever(function () {
    if (fahren == 1) {
        basic.showNumber(fahren, 0)
        maqueen.motorRun(maqueen.Motors.All, maqueen.Dir.CW, 50)
        basic.pause(2400)
        maqueen.motorStop(maqueen.Motors.All)
        fahren = 0
    } else if (fahren == 0) {
        basic.showNumber(fahren, 0)
        maqueen.motorStop(maqueen.Motors.All)
    }
})
