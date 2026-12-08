{
    id: 'p4', type: 'project', label: 'Project 04', category: 'Hardware', icon: '🔧',
    cover: 'images/project4/hall-1.jpeg', tag: 'Hardware',
    title: 'Arduino Sensor Exploration',
    summary: 'Hands-on experiments with 10+ sensors on an Arduino UNO R4 Minima: tilt, PIR, IR, laser, Hall, touch, DHT11, ultrasonic and more.',
    badge: 'PROJECT 04 · HARDWARE',
    tagline: 'Wiring up sensors, reading their signals and triggering LEDs and a buzzer.',
    status: 'Documented',
    images: [
        { url: 'images/project4/tilt-1.jpeg',       title: 'Tilt Sensor',            caption: 'Tilt switch module wired to the Arduino; the red LED reacts when tilted.' },
        { url: 'images/project4/tilt-2.jpeg',       title: 'Tilt Sensor',            caption: 'Close-up of the wiring on the Arduino UNO R4 Minima.' },
        { url: 'images/project4/pir-1.jpeg',        title: 'PIR Motion Sensor',      caption: 'The SR501 PIR sensor detects hand movement and lights the blue LED.' },
        { url: 'images/project4/pir-2.jpeg',        title: 'PIR Motion Sensor',      caption: 'Another view of the PIR sensor and its wiring.' },
        { url: 'images/project4/ir-receiver.jpeg',  title: 'IR Receiver',            caption: 'Receiving signals from an AC remote and printing them on the Serial Monitor.' },
        { url: 'images/project4/ir-obstacle.jpeg',  title: 'IR Obstacle Sensor',     caption: 'Sensor detects the nearby surface and lights the LED.' },
        { url: 'images/project4/laser-1.jpeg',      title: 'Laser Module',           caption: 'Laser diode module switched on from an Arduino pin.' },
        { url: 'images/project4/laser-2.jpeg',      title: 'Laser Module',           caption: 'The laser beam from a different angle.' },
        { url: 'images/project4/hall-1.jpeg',       title: 'Linear Hall Sensor',     caption: 'Bringing a magnet close to the Hall sensor triggers its output LED.' },
        { url: 'images/project4/water.jpeg',        title: 'Water / Rain Sensor',    caption: 'Testing the water sensor and switching on the yellow LED.' },
        { url: 'images/project4/slot-1.jpeg',       title: 'Slot (Opto) Sensor',     caption: 'Slot-type IR sensor; the LED changes when the gap is blocked.' },
        { url: 'images/project4/slot-2.jpeg',       title: 'Slot (Opto) Sensor',     caption: 'The same sensor tested with a finger in the slot.' },
        { url: 'images/project4/dht11-1.jpeg',      title: 'DHT11 Temp & Humidity',  caption: 'DHT11 module connected through a breadboard.' },
        { url: 'images/project4/dht11-2.jpeg',      title: 'DHT11 Temp & Humidity',  caption: 'Another angle of the DHT11 wiring.' },
        { url: 'images/project4/touch-1.jpeg',      title: 'Touch Sensor',           caption: 'Capacitive touch module, idle state.' },
        { url: 'images/project4/touch-2.jpeg',      title: 'Touch Sensor',           caption: 'Touching the pad turns the blue LED on.' },
        { url: 'images/project4/module-1.jpeg',     title: 'Digital Sensor Module',  caption: 'Sensor with an adjustable threshold; the LED is off.' },
        { url: 'images/project4/module-2.jpeg',     title: 'Digital Sensor Module',  caption: 'Triggered: the output LED turns on.' },
        { url: 'images/project4/module-3.jpeg',     title: 'Digital Sensor Module',  caption: 'Testing the response from another angle.' },
        { url: 'images/project4/ultrasonic.jpeg',   title: 'Ultrasonic + Buzzer',    caption: 'HC-SR04 distance sensor with an LED and buzzer alert.' }
    ],
    objective: 'Understand how different sensors detect motion, light, magnetic fields, touch, temperature and distance by wiring each one to an Arduino and seeing the result.',
    points: [
        { name: 'Wiring', text: 'Connected power, ground and signal pins for each module on the Arduino UNO R4 Minima.' },
        { name: 'Output', text: 'Used LEDs, a buzzer and the Serial Monitor to show what each sensor detects.' },
        { name: 'Tuning', text: 'Adjusted the blue potentiometer on modules to set the detection threshold.' }
    ],
    outcomes: ['Learned how digital and analog sensors differ.', 'Practised wiring breadboards and debugging circuits.', 'Read sensor data with Arduino code.'],
    specs: [{ label: 'Board', value: 'Arduino UNO R4 Minima' }, { label: 'Sensors', value: '10+ modules' }, { label: 'Language', value: 'Arduino C++' }]
}
