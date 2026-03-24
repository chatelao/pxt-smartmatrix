let matrix = SmartMatrix.create(DigitalPin.P0, 20, 10, NeoPixelMode.RGB)
matrix.Brightness(100);

forever(function () {
    matrix.scrollText("Hello World!", 512, 0, neopixel.colors(NeoPixelColors.Purple))
    pause(500)
    matrix.text("Hi!", 1, 2, NeoPixelColors.Green);
    pause(2000);
})