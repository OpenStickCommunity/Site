import React from 'react';

const boards = {
	'Microcontroller Boards': [
		{
			name: 'Raspberry Pi Pico',
			configName: 'Pico',
			pinout: '/controller-build/wiring#raspberry-pi-pico',
			website: 'https://www.raspberrypi.com/products/raspberry-pi-pico/',
			image: '/img/boards/Pico.jpg',
			supported: true,
			desc: () => (
				<p>
					The Raspberry Pi Pico is a powerful, low-cost board based on the
					Raspberry Pi RP2040 microcontroller. This build is the reference
					implementation for GP2040-CE.
				</p>
			),
		},
		{
			name: 'Raspberry Pi Pico W',
			configName: 'PicoW',
			pinout: '/controller-build/wiring#raspberry-pi-pico',
			website: 'https://www.raspberrypi.com/products/raspberry-pi-pico/',
			image: '/img/boards/PicoW.jpg',
			supported: true,
			desc: () => (
				<p>
					The Raspberry Pi Pico W is a powerful, low-cost board based on the
					Raspberry Pi RP2040 microcontroller.
				</p>
			),
		},
		{
			name: 'Raspberry Pi Pico 2',
			configName: 'Pico2',
			pinout: '/controller-build/wiring#raspberry-pi-pico',
			website: 'https://www.raspberrypi.com/products/raspberry-pi-pico-2/',
			image: '/img/boards/Pico2.jpg',
			supported: true,
			desc: () => (
				<p>
					The Raspberry Pi Pico 2 is a powerful, low-cost board based on the
					Raspberry Pi RP2350 microcontroller.
				</p>
			),
		},
		{
			name: 'Adafruit KB2040',
			configName: 'AdafruitKB2040',
			pinout: null,
			website: 'https://learn.adafruit.com/adafruit-kb2040',
			image: '/img/boards/KB2040.jpg',
			supported: true,
			desc: () => (
				<p>
					Another RP2040 board in the Pro Micro form factor, with 2 additional
					pins for USB data. This build is configured for DIY gamepad mods.
				</p>
			),
		},
		{
			name: 'Adafruit QT Py RP2040',
			configName: 'AdafruitQTPyRP2040',
			pinout: null,
			website:
				'https://www.adafruit.com/product/4900',
			image: '/img/boards/AdafruitQTPyRP2040.jpg',
			supported: true,
			desc: () => (
				<p>
					A tiny RP2040 board from Adafruit with a USB-C port and a STEMMA QT connector.
				</p>
			),
		},
		{
			name: 'Liatris',
			configName: 'Liatris',
			pinout: null,
			website:
				'https://splitkb.com/products/liatris',
			image: '/img/boards/Liatris.jpg',
			supported: true,
			desc: () => (
				<p>
					Drop in RP2040 replacement for Pro Micro builds by {' '}
					<a href="https://splitkb.com/">
						SplitKB.com
					</a>
					.
				</p>
			),
		},
		{
			name: 'Pimoroni Pico Plus 2',
			configName: 'PimoroniPicoPlus2',
			pinout: null,
			website:
				'https://shop.pimoroni.com/products/pimoroni-pico-plus-2',
			image: '/img/boards/PimoroniPicoPlus2.jpg',
			supported: true,
			desc: () => (
				<p>
					A Pico sized RP2350 board from Pimoroni with a USB-C port. Combine it with a GPIO breakout or screw terminal board for an easy DIY arcade stick.
				</p>
			),
		},
		{
			name: 'Seeed XAIO RP2040',
			configName: 'SeeedXIAORP2040',
			pinout: null,
			website:
				'https://wiki.seeedstudio.com/XIAO-RP2040/',
			image: '/img/boards/SeeedXIAORP2040.jpg',
			supported: true,
			desc: () => (
				<p>
					The Seeed Studio XIAO RP2040 is a small RP2040 board created by Seeed Studio.
				</p>
			),
		},
		{
			name: 'SparkFun Pro Micro',
			configName: 'SparkFunProMicro',
			pinout: null,
			website:
				'https://learn.sparkfun.com/tutorials/pro-micro-rp2040-hookup-guide',
			image: '/img/boards/SparkFunProMicro.jpg',
			supported: true,
			desc: () => (
				<p>
					An RP2040 board in the Pro Micro form factor. This build is a drop-in
					replacement for the{' '}
					<a href="https://github.com/MickGyver/DaemonBite-Arcade-Encoder">
						Daemonbite Arcade Encoder
					</a>
					.
				</p>
			),
		},
		{
			name: 'SparkFun Pro Micro RP2350',
			configName: 'SparkFunProMicroRP2350',
			pinout: null,
			website:
				'https://www.sparkfun.com/sparkfun-pro-micro-rp2350.html',
			image: '/img/boards/SparkFunProMicroRP2350.jpg',
			supported: true,
			desc: () => (
				<p>
					The RP2350 version of the SparkFun Pro Micro. This build uses the same Daemonbite Arcade Encoder pin layout as the RP2040 version.
				</p>
			),
		},
		{
			name: 'Waveshare RP2040-Zero',
			configName: 'WaveshareZero',
			pinout: null,
			website: 'https://www.waveshare.com/wiki/RP2040-Zero',
			image: '/img/boards/WaveshareZero.jpg',
			supported: true,
			desc: () => (
				<p>
					The{' '}
					<a href="https://www.waveshare.com/rp2040-zero.htm">
						Waveshare RP2040-Zero
					</a>{' '}
					is a small form factor board with castellated pins and USB-C, making
					this a popular choice for custom built PCBs without the need for SMT
					assembly.
				</p>
			),
		},
		{
			name: 'Waveshare RP2350B-Plus-W',
			configName: 'WaveshareRP2350BPlusW',
			pinout: null,
			website:
				'https://www.waveshare.com/wiki/RP2350B-Plus-W',
			image: '/img/boards/WaveshareRP2350BPlusW.jpg',
			supported: true,
			desc: () => (
				<p>
					A Pico sized RP2350B board from Waveshare with extra GPIO pins. Combine it with a GPIO breakout or screw terminal board for an easy DIY arcade stick.
				</p>
			),
		},
	],
	'Community Devices': [
		{
			name: 'Alpenmeister M v2',
			configName: 'AlpenmeisterMv2',
			pinout: null,
			website:
				'https://alpenmeister.com/en/products/meisterbox-m',
			image: '/img/boards/AlpenmeisterMv2.jpg',
			category: 'closed',
			desc: () => (
				<p>
					Configuration for the Alpenmeister M v2 leverless controller by{' '}
					<a href="https://alpenmeister.com/">Alpenmeister</a>.
				</p>
			),
		},
		{
			name: 'Alpenmeister TE v1',
			configName: 'AlpenmeisterTEv1',
			pinout: null,
			website:
				'https://alpenmeister.com/en/products/alpenmeister-te-tournament-edition',
			image: '/img/boards/AlpenmeisterTEv1.jpg',
			category: 'open',
			desc: () => (
				<p>
					Configuration for the Alpenmeister TE v1, a Hall Effect leverless controller by{' '}
					<a href="https://alpenmeister.com/">Alpenmeister</a>. PCB and design files can be found{' '}
					<a href="https://github.com/ALPNMSTR/AlpenmeisterTE-v1">here</a>.
				</p>
			),
		},
		{
			name: 'ARC Accessibility Controller',
			configName: 'ARCController',
			pinout: null,
			website: 'https://github.com/OpenStickCommunity/Hardware/tree/main/Boards/GP2040-CE%20Official%20Controllers/ARC%20Accessibility%20Controller',
			image: '/img/boards/ARCController.jpg',
			category: 'official',
			desc: () => (
				<p>
					The ARC Controller is an accessibility controller.{' '}
					This was designed by TheTrain taking some design ideas from <a href="https://github.com/jfedor2">jfedor2</a>{' '}
					as well as the universal standards for accessibility controller connectors.
				</p>
			),
		},
		{
			name: 'Flatbox Rev 4',
			configName: 'FlatboxRev4',
			pinout: null,
			website: 'https://github.com/jfedor2/flatbox/tree/master/hardware-rev4',
			image: '/img/boards/FlatboxRev4.jpg',
			category: 'open',
			desc: () => (
				<p>
					Stickless PCB designed by{' '}
					<a href="https://github.com/jfedor2">jfedor2</a> using an embedded
					RP2040 chip.
				</p>
			),
		},
		{
			name: 'Flatbox Rev 5',
			configName: 'FlatboxRev5',
			pinout: null,
			website: 'https://github.com/jfedor2/flatbox/tree/master/hardware-rev5',
			image: '/img/boards/FlatboxRev5.jpg',
			category: 'open',
			desc: () => (
				<p>
					Stickless PCB designed by{' '}
					<a href="https://github.com/jfedor2">jfedor2</a> using the Waveshare
					RP2040-Zero.
				</p>
			),
		},
		{
			name: 'Flatbox Rev 5 Southpaw',
			configName: 'FlatboxRev5Southpaw',
			pinout: null,
			website: 'https://github.com/SkylaHila/flatbox-southpaw',
			image: '/img/boards/FlatboxRev5Southpaw.jpg',
			category: 'open',
			desc: () => (
				<p>
					Mirrored version of the Flatbox Rev 5 by SkylaHila. Based on the Flatbox Rev 5 by 
					<a href="https://github.com/jfedor2">jfedor2</a>.
				</p>
			),
		},
		{
			name: 'Flatbox Rev 5 RGB',
			configName: 'FlatboxRev5RGB',
			pinout: null,
			website:
				'https://github.com/OpenStickCommunity/Hardware/tree/main/Boards/GP2040-CE%20Official%20Controllers/Flatbox%20Rev%205%20RGB',
			image: '/img/boards/FlatboxRev5RGB.jpg',
			category: 'open',
			desc: () => (
				<p>
					Stickless PCB designed by{' '}
					<a href="https://github.com/jfedor2">jfedor2</a> and{' '}
					<a href="https://github.com/TheTrainGoes">TheTrain</a> using the
					Waveshare RP2040-Zero.
				</p>
			),
		},
		{
			name: 'Flatbox Rev 5 USB Passthrough',
			configName: 'FlatboxRev5USBPassthrough',
			pinout: null,
			website:
				'https://github.com/OpenStickCommunity/Hardware/tree/main/Boards/GP2040-CE%20Official%20Controllers/Flatbox%20Rev%205%20Passthrough',
			image: '/img/boards/FlatboxRev5USBPassthrough.jpg',
			category: 'open',
			desc: () => (
				<p>
					Stickless PCB designed by{' '}
					<a href="https://github.com/jfedor2">jfedor2</a> and{' '}
					<a href="https://github.com/TheTrainGoes">TheTrain</a> using the
					Waveshare RP2040-Zero.
				</p>
			),
		},
		{
			name: 'Flatbox Rev 8',
			configName: 'FlatboxRev8',
			pinout: null,
			website:
				'https://github.com/jfedor2/flatbox/tree/master/hardware-rev8',
			image: '/img/boards/FlatboxRev8.jpg',
			category: 'open',
			desc: () => (
				<p>
					An RP2350 revision of the Flatbox by{' '}
					<a href="https://github.com/jfedor2">jfedor2</a>.
				</p>
			),
		},
		{
			name: 'GP2040-CE Keyboard Converter',
			configName: 'KeyboardConverter',
			pinout: null,
			website:
				'https://github.com/OpenStickCommunity/Hardware/tree/main/Boards/Supported%20Boards/GP2040%20Keyboard%20Converter/Waveshare%20Zero-PCB',
			image: '/img/boards/KeyboardConverter.jpg',
			category: 'open',
			desc: () => (
				<p>
					The GP2040-CE Keyboard Converter Case is designed to be a USB Host
					Device for the use of a keyboard with the GP2040-CE project.
				</p>
			),
		},
		{
			name: 'Granola Summit',
			configName: 'Granola',
			pinout: null,
			website: 'https://granola.games/collections/controllers',
			image: '/img/boards/Granola.jpg',
			category: 'open',
			desc: () => (
				<p>
					Configuration for the {' '}
					<a href="https://granola.games/">
					   Granola Summit
					</a>
					. PCB and design files can be found <a href="https://github.com/michaelswitzer/granola-summit">here</a>.
				</p>
			),
		},
		{
			name: 'Granola Beacon',
			configName: 'GranolaBeacon',
			pinout: null,
			website: 'https://granola.games/products/beacon',
			image: '/img/boards/GranolaBeacon.jpg',
			category: 'closed',
			desc: () => (
				<p>
					Configuration for the {' '}
					<a href="https://granola.games/products/beacon">
					   Granola Beacon
					</a>
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX B16',
			configName: 'Haute42COSMOXB16',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXB16.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX B16.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX C16',
			configName: 'Haute42COSMOXC16',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXC16.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX C16.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX C16-S',
			configName: 'Haute42COSMOXC16S',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXC16S.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX C16-S.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX C-AS',
			configName: 'Haute42COSMOXCAS',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXCAS.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX C-AS.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX C-AS Analog',
			configName: 'Haute42COSMOXCASAnalog',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXCAS.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX C-AS Analog.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX C-AS Lite',
			configName: 'Haute42COSMOXCASLite',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXCASLite.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX C-AS Lite.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX C-AT',
			configName: 'Haute42COSMOXCAT',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXCAT.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX C-AT.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX E16',
			configName: 'Haute42COSMOXE16',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXE16.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX E16.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX G12',
			configName: 'Haute42COSMOXG12',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXG12.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX G12.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX G13',
			configName: 'Haute42COSMOXG13',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXG13.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX G13.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX G16',
			configName: 'Haute42COSMOXG16',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXG16.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX G16.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX M12+',
			configName: 'Haute42COSMOXM12Plus',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXM12Plus.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX M12+.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX M13',
			configName: 'Haute42COSMOXM13',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXM13.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX M13.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX M16',
			configName: 'Haute42COSMOXM16',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXM16.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX M16.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX M16+',
			configName: 'Haute42COSMOXM16Plus',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXM16Plus.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX M16+.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX M Lite',
			configName: 'Haute42COSMOXMLite',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXMLite.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the {' '}
					<a href="https://haute42-cosmox.com/">
					   HautePad M Lite
					</a>
					. The HautePad M Lite product contains special case RGB code specific to the M-Lite.
					The firmware uf2 will automatically set the case rgbs and mode to enable full LEDs. 
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX M Ultra',
			configName: 'Haute42COSMOXMUltra',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXMUltra.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the {' '}
					<a href="https://haute42-cosmox.com/">
					   HautePad M Ultra
					</a>
					. The HautePad M Ultra product contains special case RGB code specific to the M Ultra.
					The firmware uf2 will automatically set the case rgbs and mode to enable full LEDs. 
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX M Ultra Gen 2',
			configName: 'Haute42COSMOXMUltraGen2',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXMUltraGen2.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX M Ultra Gen 2.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX Mini',
			configName: 'Haute42COSMOXMini',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXMini.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX Mini.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX P12',
			configName: 'Haute42COSMOXP12',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXP12.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX P12.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX R16',
			configName: 'Haute42COSMOXR16',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXR16.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX R16.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX S13',
			configName: 'Haute42COSMOXS13',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXS13.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX S13.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX S16',
			configName: 'Haute42COSMOXS16',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXS16.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX S16.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX T12',
			configName: 'Haute42COSMOXT12',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXT12.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX T12.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX T13',
			configName: 'Haute42COSMOXT13',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXT13.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX T13.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX T16',
			configName: 'Haute42COSMOXT16',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXT16.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX T16.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX U12',
			configName: 'Haute42COSMOXU12',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXU12.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX U12.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX U16',
			configName: 'Haute42COSMOXU16',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXU16.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX U16.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX V16',
			configName: 'Haute42COSMOXV16',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXV16.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX V16.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX X Series',
			configName: 'Haute42COSMOXX',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXX.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX X Series.
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX X Series Analog',
			configName: 'Haute42COSMOXXAnalog',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXXAnalog.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the {' '}
					<a href="https://haute42-cosmox.com/">
					   HautePad X Series in Analog Configuration
					</a>
					. The HautePad X Series with the analog attachment requires a special configuration file to work immediately. 
				</p>
			),
		},
		{
			name: 'Haute42 COSMOX X-Move',
			configName: 'Haute42COSMOXXMove',
			pinout: null,
			website: 'https://haute42-cosmox.com/',
			image: '/img/boards/Haute42COSMOXXMove.jpg',
			category: 'haute',
			desc: () => (
				<p>
					Configuration for the Haute42 COSMOX X-Move.
				</p>
			),
		},
		{
			name: 'Mavercade Rev1',
			configName: 'MavercadeRev1',
			pinout: null,
			website:
				'https://mavercade.com/',
			image: '/img/boards/MavercadeRev1.jpg',
			category: 'closed',
			desc: () => (
				<p>
					Configuration for the{' '}
					<a href="https://mavercade.com/">
						Mavercade Rev1
					</a>
					. These revisions use a Waveshare RP2040-Zero board.
				</p>
			),
		},
		{
			name: 'Mavercade KeebBrawler-02MX Rev2',
			configName: 'MavercadeKeebBrawler02MXRev2',
			pinout: null,
			website:
				'https://mavercade.com/collections/mavercade-fightsticks',
			image: '/img/boards/MavercadeKeebBrawler02MXRev2.jpg',
			category: 'closed',
			desc: () => (
				<p>
					Configuration for the{' '}
					<a href="https://mavercade.com/collections/mavercade-fightsticks">Mavercade KeebBrawler-02MX Rev2</a>.
				</p>
			),
		},
		{
			name: 'Mavercade KeebBrawler-02MXR Rev2',
			configName: 'MavercadeKeebBrawler02MXRRev2',
			pinout: null,
			website:
				'https://mavercade.com/collections/mavercade-fightsticks',
			image: '/img/boards/MavercadeKeebBrawler02MXRRev2.jpg',
			category: 'closed',
			desc: () => (
				<p>
					Configuration for the{' '}
					<a href="https://mavercade.com/collections/mavercade-fightsticks">Mavercade KeebBrawler-02MXR Rev2</a>.
				</p>
			),
		},
		{
			name: 'Mavercade KeebBrawler-03MX Rev2',
			configName: 'MavercadeKeebBrawler03MXRev2',
			pinout: null,
			website:
				'https://mavercade.com/collections/mavercade-fightsticks',
			image: '/img/boards/MavercadeKeebBrawler03MXRev2.jpg',
			category: 'closed',
			desc: () => (
				<p>
					Configuration for the{' '}
					<a href="https://mavercade.com/collections/mavercade-fightsticks">Mavercade KeebBrawler-03MX Rev2</a>.
				</p>
			),
		},
		{
			name: 'Mavercade KeebBrawler-04MX Rev2',
			configName: 'MavercadeKeebBrawler04MXRev2',
			pinout: null,
			website:
				'https://mavercade.com/collections/mavercade-fightsticks',
			image: '/img/boards/MavercadeKeebBrawler04MXRev2.jpg',
			category: 'closed',
			desc: () => (
				<p>
					Configuration for the{' '}
					<a href="https://mavercade.com/collections/mavercade-fightsticks">Mavercade KeebBrawler-04MX Rev2</a>.
				</p>
			),
		},
		{
			name: 'Mavercade KeebBrawler-04 Rev3',
			configName: 'MavercadeKeebBrawler04Rev3',
			pinout: null,
			website:
				'https://mavercade.com/collections/mavercade-fightsticks',
			image: '/img/boards/MavercadeKeebBrawler04Rev3.jpg',
			category: 'closed',
			desc: () => (
				<p>
					Configuration for the{' '}
					<a href="https://mavercade.com/collections/mavercade-fightsticks">Mavercade KeebBrawler-04 Rev3</a>.
				</p>
			),
		},
		{
			name: 'Mavercade KeebBrawler-05 Rev3',
			configName: 'MavercadeKeebBrawler05Rev3',
			pinout: null,
			website:
				'https://mavercade.com/collections/mavercade-fightsticks',
			image: '/img/boards/MavercadeKeebBrawler05Rev3.jpg',
			category: 'closed',
			desc: () => (
				<p>
					Configuration for the{' '}
					<a href="https://mavercade.com/collections/mavercade-fightsticks">Mavercade KeebBrawler-05 Rev3</a>.
				</p>
			),
		},
		{
			name: 'Mavercade KeebFighter-02 Rev2',
			configName: 'MavercadeKeebFighter02Rev2',
			pinout: null,
			website:
				'https://mavercade.com/collections/mavercade-fightsticks',
			image: '/img/boards/MavercadeKeebFighter02Rev2.jpg',
			category: 'closed',
			desc: () => (
				<p>
					Configuration for the{' '}
					<a href="https://mavercade.com/collections/mavercade-fightsticks">Mavercade KeebFighter-02 Rev2</a>.
				</p>
			),
		},
		{
			name: 'Mavercade KeebFighter-03 Rev2',
			configName: 'MavercadeKeebFighter03Rev2',
			pinout: null,
			website:
				'https://mavercade.com/collections/mavercade-fightsticks',
			image: '/img/boards/MavercadeKeebFighter03Rev2.jpg',
			category: 'closed',
			desc: () => (
				<p>
					Configuration for the{' '}
					<a href="https://mavercade.com/collections/mavercade-fightsticks">Mavercade KeebFighter-03 Rev2</a>.
				</p>
			),
		},
		{
			name: 'Mavercade KeebFighter-04 Rev2',
			configName: 'MavercadeKeebFighter04Rev2',
			pinout: null,
			website:
				'https://mavercade.com/collections/mavercade-fightsticks',
			image: '/img/boards/MavercadeKeebFighter04Rev2.jpg',
			category: 'closed',
			desc: () => (
				<p>
					Configuration for the{' '}
					<a href="https://mavercade.com/collections/mavercade-fightsticks">Mavercade KeebFighter-04 Rev2</a>.
				</p>
			),
		},
		{
			name: 'Mavercade KeebFighter-04 Rev3',
			configName: 'MavercadeKeebFighter04Rev3',
			pinout: null,
			website:
				'https://mavercade.com/collections/mavercade-fightsticks',
			image: '/img/boards/MavercadeKeebFighter04Rev3.jpg',
			category: 'closed',
			desc: () => (
				<p>
					Configuration for the{' '}
					<a href="https://mavercade.com/collections/mavercade-fightsticks">Mavercade KeebFighter-04 Rev3</a>.
				</p>
			),
		},
		{
			name: 'Mavercade KeebFighter+S3 Rev2',
			configName: 'MavercadeKeebFighterPlusS3Rev2',
			pinout: null,
			website:
				'https://mavercade.com/collections/mavercade-fightsticks',
			image: '/img/boards/MavercadeKeebFighterPlusS3Rev2.jpg',
			category: 'closed',
			desc: () => (
				<p>
					Configuration for the{' '}
					<a href="https://mavercade.com/collections/mavercade-fightsticks">Mavercade KeebFighter+S3 Rev2</a>.
				</p>
			),
		},
		{
			name: 'Mavercade KeebFighter+S4 Rev2',
			configName: 'MavercadeKeebFighterPlusS4Rev2',
			pinout: null,
			website:
				'https://mavercade.com/collections/mavercade-fightsticks',
			image: '/img/boards/MavercadeKeebFighterPlusS4Rev2.jpg',
			category: 'closed',
			desc: () => (
				<p>
					Configuration for the{' '}
					<a href="https://mavercade.com/collections/mavercade-fightsticks">Mavercade KeebFighter+S4 Rev2</a>.
				</p>
			),
		},
		{
			name: 'Mavercade KeebFighterS3 Rev3',
			configName: 'MavercadeKeebFighterS3Rev3',
			pinout: null,
			website:
				'https://mavercade.com/collections/mavercade-fightsticks',
			image: '/img/boards/MavercadeKeebFighterS3Rev3.jpg',
			category: 'closed',
			desc: () => (
				<p>
					Configuration for the{' '}
					<a href="https://mavercade.com/collections/mavercade-fightsticks">Mavercade KeebFighterS3 Rev3</a>.
				</p>
			),
		},
		{
			name: 'Mavercade KeebFighterS4 Rev3',
			configName: 'MavercadeKeebFighterS4Rev3',
			pinout: null,
			website:
				'https://mavercade.com/collections/mavercade-fightsticks',
			image: '/img/boards/MavercadeKeebFighterS4Rev3.jpg',
			category: 'closed',
			desc: () => (
				<p>
					Configuration for the{' '}
					<a href="https://mavercade.com/collections/mavercade-fightsticks">Mavercade KeebFighterS4 Rev3</a>.
				</p>
			),
		},
		{
			name: 'Mavercade KeebFighterS5 Rev3',
			configName: 'MavercadeKeebFighterS5Rev3',
			pinout: null,
			website:
				'https://mavercade.com/collections/mavercade-fightsticks',
			image: '/img/boards/MavercadeKeebFighterS5Rev3.jpg',
			category: 'closed',
			desc: () => (
				<p>
					Configuration for the{' '}
					<a href="https://mavercade.com/collections/mavercade-fightsticks">Mavercade KeebFighterS5 Rev3</a>.
				</p>
			),
		},
		{
			name: 'Mavercade NanoFighter',
			configName: 'MavercadeNanoFighter',
			pinout: null,
			website:
				'https://mavercade.com/collections/mavercade-fightsticks',
			image: '/img/boards/MavercadeNanoFighter.jpg',
			category: 'closed',
			desc: () => (
				<p>
					Configuration for the{' '}
					<a href="https://mavercade.com/collections/mavercade-fightsticks">Mavercade NanoFighter</a>.
				</p>
			),
		},
		{
			name: 'MiSTercadeV2',
			configName: 'MiSTercadeV2',
			pinout: null,
			website:
				'https://github.com/misteraddons/MiSTercadeV1',
			image: '/img/boards/MistercadeV2.jpg',
			category: 'closed',
			desc: () => (
				<p>
					Configuration for the{' '}
					<a href="https://misteraddons.com/products/mistercade-v2-kit-mister-fpga-jamma-arcade-kit">
						Mistercade V2
					</a>
					. MiSTercade is the original JAMMA extension for MiSTer FPGA.
				</p>
			),
		},
		{
			name: 'OMNI Arcade FightCard v1',
			configName: 'OMNIFightCardv1',
			pinout: null,
			website:
				'https://www.etsy.com/shop/OmniArcade',
			image: '/img/boards/OMNIFightCardv1.jpg',
			category: 'closed',
			desc: () => (
				<p>
					A 10 button card by{' '}
					<a href="https://www.etsy.com/shop/OmniArcade">OMNI Arcade</a>. It uses the same pinout as the RP2040 Mini Breakout Board.
				</p>
			),
		},
		{
			name: 'OMNI FightCard v2',
			configName: 'OMNIFightCardv2',
			pinout: null,
			website:
				'https://github.com/OpenStickCommunity/GP2040-CE/tree/main/configs/OMNIFightCardv2',
			image: '/img/boards/OMNIFightCardv2.svg',
			category: 'closed',
			desc: () => (
				<p>
					Configuration for the FightCard v2 by Layershift. It has a Function button, with Home and Capture on hotkeys.
				</p>
			),
		},
		{
			name: 'Open Core0',
			configName: 'OpenCore0',
			pinout: null,
			website:
				'https://github.com/OpenStickCommunity/Hardware/tree/main/Boards/GP2040-CE%20Official%20Controllers/Open_Core0',
			image: '/img/boards/OpenCore0.jpg',
			category: 'official',
			desc: () => (
				<p>
					Open source stickless controller designed by {' '}
					<a href="https://github.com/TheTrainGoes">
						TheTrain
					</a>.
				</p>
			),
		},
		{
			name: 'Open Core0 WASD',
			configName: 'OpenCore0WASD',
			pinout: null,
			website:
				'https://github.com/OpenStickCommunity/Hardware/tree/main/Boards/GP2040-CE%20Official%20Controllers/Open_Core0%20WASD',
			image: '/img/boards/OpenCore0WASD.jpg',
			category: 'official',
			desc: () => (
				<p>
					Open source stickless WASD controller designed by {' '} 
					<a href="https://github.com/TheTrainGoes"> 
						TheTrain
					</a>.
				</p>
			),
		},
		{
			name: 'Open Core0 MIXUP',
			configName: 'OpenCore0MIXUP',
			pinout: null,
			website:
				'https://github.com/OpenStickCommunity/Hardware/tree/main/Boards/GP2040-CE%20Official%20Controllers/Open_Core0%20MIXUP',
			image: '/img/boards/OpenCore0MIXUP.jpg',
			category: 'official',
			desc: () => (
				<p>
					Open source stickless MIXUP controller designed by{' '}
					<a href="https://github.com/TheTrainGoes">TheTrain</a>.
				</p>
			),
		},
		{
			name: 'OSUMGP-RP2040',
			configName: 'OSUMGP-RP2040',
			pinout: null,
			website:
				'https://github.com/NickGuyver/OSUMGP-RP2040',
			image: '/img/boards/OSUMGP-RP2040.jpg',
			category: 'open',
			desc: () => (
				<p>
					OSUMGP-RP2040: Open Source Universal Modern Game Pad - RP2040 Edition by
					<a href="https://github.com/NickGuyver/OSUMGP-RP2040"> 
						NickGuyver
					</a>.
				</p>
			),
		},
		{
			name: 'Pico Fighting Board',
			configName: 'PicoFightingBoard',
			pinout: null,
			website: 'https://github.com/FeralAI/PicoFightingBoard',
			image: '/img/boards/PicoFightingBoard.jpg',
			category: 'open',
			desc: () => (
				<p>
					Arcade encoder board designed by {' '}
					<a href="https://github.com/FeralAI">FeralAI</a> using a Raspberry Pi
					Pico or pin-equivalent RP2040 board.
				</p>
			),
		},
		{
			name: 'PXP-Gamepad',
			configName: 'PXPGamepad',
			pinout: null,
			website: 'https://github.com/MegaBitmap/PXP-Gamepad',
			image: '/img/boards/PXPGamepad.png',
			category: 'open',
			desc: () => (
				<p>
					DIY universal controller pocket gamepad by {' '}
					<a href="https://github.com/MegaBitmap/PXP-Gamepad">MegaBitmap</a> using
					an RP2040-Zero MCU soldered onto a custom PCB.
				</p>
			),
		},
		{
			name: 'Reflex Encode v1.2',
			configName: 'ReflexEncodeV1.2',
			pinout: null,
			website: 'https://github.com/misteraddons/ReflexFightingBoard',
			image: '/img/boards/ReflexEncode_v1.2.jpg',
			category: 'open',
			desc: () => (
				<p>
					Arcade encoder board designed and sold by{' '}
					<a href="https://github.com/misteraddons">MiSTerAddons</a> using an
					embedded RP2040 chip.
				</p>
			),
		},
		{
			name: 'Reflex Encode v2.0',
			configName: 'ReflexEncodeV2.0',
			pinout: null,
			website: 'https://github.com/misteraddons/ReflexFightingBoard',
			image: '/img/boards/ReflexEncode_v2.0.jpg',
			category: 'open',
			desc: () => (
				<p>
					Arcade encoder board designed and sold by {' '}
					<a href="https://github.com/misteraddons">MiSTerAddons</a> using an
					embedded RP2040 chip.
				</p>
			),
		},
		{
			name: 'Reflex CTRL Genesis 6',
			configName: 'ReflexCtrlGenesis6',
			pinout: null,
			website: 'https://misteraddons.com/products/reflex-ctrl',
			image: '/img/boards/ReflexCTRLGenesis6.png',
			category: 'open',
			desc: () => (
				<p>
					Reflex Board Open source PCB for Sega Genesis 6 button Controller replacement PCBs
					designed and sold by{' '}
					<a href="https://github.com/misteraddons">MiSTerAddons</a> using an
					embedded RP2040 chip.
				</p>
			),
		},
		{
			name: 'Reflex CTRL NES',
			configName: 'ReflexCtrlNES',
			pinout: null,
			website: 'https://misteraddons.com/products/reflex-ctrl',
			image: '/img/boards/ReflexCTRLNES.png',
			category: 'open',
			desc: () => (
				<p>
					Reflex Board Open source PCB for NES Controller replacement PCBs
					designed and sold by{' '}
					<a href="https://github.com/misteraddons">MiSTerAddons</a> using an
					embedded RP2040 chip.
				</p>
			),
		},
		{
			name: 'Reflex CTRL SNES',
			configName: 'ReflexCtrlSNES',
			pinout: null,
			website: 'https://misteraddons.com/products/reflex-ctrl',
			image: '/img/boards/ReflexCTRLSNES.png',
			category: 'open',
			desc: () => (
				<p>
					Reflex Board Open source PCB for SNES Controller replacement PCBs
					designed and sold by{' '}
					<a href="https://github.com/misteraddons">MiSTerAddons</a> using an
					embedded RP2040 chip.
				</p>
			),
		},
		{
			name: 'Reflex CTRL Saturn',
			configName: 'ReflexCtrlSaturn',
			pinout: null,
			website: 'https://misteraddons.com/products/reflex-ctrl',
			image: '/img/boards/ReflexCTRLSaturn.png',
			category: 'open',
			desc: () => (
				<p>
					Reflex Board Open source PCB for Sega Saturn Controller replacement PCBs
					designed and sold by{' '}
					<a href="https://github.com/misteraddons">MiSTerAddons</a> using an
					embedded RP2040 chip.
				</p>
			),
		},
		{
			name: 'Reflex CTRL Virtual Boy',
			configName: 'ReflexCtrlVB',
			pinout: null,
			website: 'https://misteraddons.com/products/reflex-ctrl',
			image: '/img/boards/ReflexCTRLVB.png',
			category: 'open',
			desc: () => (
				<p>
					Reflex Board Open source PCB for Virtual Boy Controller replacement PCBs
					designed and sold by{' '}
					<a href="https://github.com/misteraddons">MiSTerAddons</a> using an
					embedded RP2040 chip.
				</p>
			),
		},
		{
			name: 'RP2040 Advanced Breakout',
			configName: 'RP2040AdvancedBreakoutBoard',
			pinout: null,
			website:
				'https://github.com/OpenStickCommunity/Hardware/tree/main/Boards/GP2040-CE%20Official%20Boards/RP2040%20Advanced%20Breakout%20Board/RP2040%20Advanced%20Breakout%20Board',
			image: '/img/boards/RP2040AdvancedBreakoutBoard.jpg',
			category: 'official',
			desc: () => (
				<p>
					Arcade encoder board designed by {' '}
					<a href="https://github.com/TheTrainGoes">TheTrain</a> using an
					embedded RP2040, and is the official board of the GP2040-CE project.
				</p>
			),
		},
		{
			name: 'RP2040 Advanced Breakout (USB Passthrough)',
			configName: 'RP2040AdvancedBreakoutBoardUSBPassthrough',
			pinout: null,
			website: 'https://github.com/OpenStickCommunity/Hardware/tree/main/Boards/GP2040-CE%20Official%20Boards/RP2040%20Advanced%20Breakout%20Board/RP2040%20Advanced%20Breakout%20Board%20-%20Passthrough',
			image: '/img/boards/RP2040AdvancedBreakoutBoardUSBPassthrough.jpg',
			category: 'official',
			desc: () => 
				<p>
					Official USB Passthrough Board of the Open Stick project.  Updated version of 
					the RP2040 Advanced Breakout Board with USB passthrough included on the board.
				</p>,
		},
		{
			name: 'RP2040 Mini Breakout Board',
			configName: 'RP2040MiniBreakoutBoard',
			pinout: null,
			website:
				'https://github.com/OpenStickCommunity/Hardware/tree/main/Boards/GP2040-CE%20Official%20Boards/RP2040%20Mini%20Breakout%20Board/RP2040%20Mini%20Breakout%20Board',
			image: '/img/boards/RP2040MiniBreakoutBoard.jpg',
			category: 'open',
			desc: () => (
				<p>
					A reduced-footprint spin off of the RP2040 Advanced Breakout Board designed by {' '}
					<a href="https://github.com/TheTrainGoes">
						TheTrain
					</a>.
				</p>
			),
		},
		{
			name: 'RP2040 Mini Breakout Board (USB Passthrough)',
			configName: 'RP2040MiniBreakoutBoardUSBPassthrough',
			pinout: null,
			website:
				'https://github.com/OpenStickCommunity/Hardware/tree/main/Boards/GP2040-CE%20Official%20Boards/RP2040%20Mini%20Breakout%20Board/RP2040%20Mini%20Breakout%20Board%20-%20Passthrough',
			image: '/img/boards/RP2040MiniBreakoutBoardPT.jpg',
			category: 'open',
			desc: () => (
				<p>
					The USB passthrough version of the RP2040 Mini Breakout Board designed by{' '}
					<a href="https://github.com/TheTrainGoes">TheTrain</a>.
				</p>
			),
		},
		{
			name: 'ScrubTier BentoBox',
			configName: 'BentoBox',
			pinout: null,
			website:
				'https://github.com/OpenStickCommunity/GP2040-CE/tree/main/configs/BentoBox',
			image: '/img/boards/BentoBox.jpg',
			category: 'closed',
			desc: () => (
				<p>
					Configuration for the{' '}
					<a href="https://scrubtier.co.uk/">
						ScrubTier BentoBox v1 and v2 as well as the GGEZStick Keebfighters
					</a>
					.
				</p>
			),
		},
		{
			name: 'SGF Devices',
			configName: 'SGFDevices',
			pinout: null,
			website: 'https://sgfdevices.com/collections/controllers',
			image: '/img/boards/SGFFaust.jpg',
			category: 'closed',
			desc: () => (
				<p>
					The SGF stickless controllers are inspired by the open-source
					flatbox rev4 design by jfedor.
				</p>
			),
		},
		{
			name: 'Speedy Labs LightFox',
			configName: 'SpeedyLabsLightFox',
			pinout: null,
			website:
				'https://www.speedylabs.us/product/lightfox-light-fighting-box/',
			image: '/img/boards/SpeedyLabsLightFox.jpg',
			category: 'closed',
			desc: () => (
				<p>
					Configuration for the LightFox by{' '}
					<a href="https://www.speedylabs.us/">Speedy Labs</a>.
				</p>
			),
		},
		{
			name: 'Speedy Labs SplitFox Pro HE',
			configName: 'SpeedyLabsSplitFoxHE',
			pinout: null,
			website:
				'https://www.speedylabs.us/product/splitfox-pro-split-fighting-box-pro/',
			image: '/img/boards/SpeedyLabsSplitFoxHE.jpg',
			category: 'closed',
			desc: () => (
				<p>
					Configuration for the SplitFox Pro HE by{' '}
					<a href="https://www.speedylabs.us/">Speedy Labs</a>.
				</p>
			),
		},
		{
			name: 'Speedy Labs SplitFox Pro HE Mix',
			configName: 'SpeedyLabsSplitFoxHEMix',
			pinout: null,
			website:
				'https://www.speedylabs.us/product/splitfox-pro-split-fighting-box-pro/',
			image: '/img/boards/SpeedyLabsSplitFoxHEMix.jpg',
			category: 'closed',
			desc: () => (
				<p>
					Configuration for the SplitFox Pro HE Mix by{' '}
					<a href="https://www.speedylabs.us/">Speedy Labs</a>.
				</p>
			),
		},
		{
			name: 'Zero Rhythm',
			configName: 'ZeroRhythm',
			pinout: null,
			website: 'https://github.com/OpenStickCommunity/Hardware/tree/main/Boards/GP2040-CE%20Official%20Controllers/Zero%20Rhythm',
			image: '/img/boards/Zero_Rhythm.jpg',
			category: 'official',
			desc: () => (
				<p>
					The Zero Rhythm is a controller for the Theatrhythm game on the Nintendo Switch.{' '}
					 It allows you to play rhythm as well as dual stick games in a double WASD layout.
				</p>
			),
		},
	],
};

export default boards;
