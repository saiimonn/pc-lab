(()=>{var cf=[["Second NVMe","nvme",null],["SATA SSD","sata",[["Samsung 870 EVO 1 TB",85,"2.5 in \xB7 SATA III",4,1],["Crucial MX500 2 TB",139,"2.5 in \xB7 SATA III",5,2],["Kingston A400 480 GB",35,"2.5 in \xB7 SATA III",3,.48]]],["Hard drive","hdd",[["Seagate BarraCuda 2 TB",59,"ST2000DM008 \xB7 3.5 in",12,2],["WD Blue 4 TB",89,"WD40EZAX \xB7 3.5 in",12,4],["Toshiba N300 8 TB",189,"NAS \xB7 3.5 in",15,8]]],["Case fans","fans",[["ARCTIC P12 PWM PST",10,"120 mm \xB7 single",3],["Noctua NF-A12x25 PWM",32,"120 mm \xB7 single",3],["Corsair iCUE AF120 RGB Elite",89,"120 mm \xB7 triple kit",12],["Lian Li UNI FAN SL120 V2",89,"120 mm \xB7 triple kit",12]]],["Fan hub","hub",[["ARCTIC Case Fan Hub",12,"10 PWM ports \xB7 SATA power",2],["Corsair Commander Core XT",59,"6 PWM + RGB \xB7 internal USB",4]]],["Lighting","strip",[["Phanteks Neon M1",24,"1 m \xB7 5 V addressable RGB",9],["Corsair iCUE Lighting Node PRO",55,"4 RGB strips \xB7 USB controller",12]]],["Thermal paste","paste",[["ARCTIC MX-6",8,"4 g syringe"],["Noctua NT-H2",13,"3.5 g syringe"],["Thermal Grizzly Kryonaut",10,"1 g syringe"]]],["GPU support","support",[["DeepCool GH-01",16,"Adjustable support bracket"],["Cooler Master ELV8",27,"ARGB \xB7 horizontal bracket",3]]],["Wi-Fi","wifi",[["TP-Link Archer TX3000E",46,"PCIe x1 \xB7 Wi-Fi 6 + Bluetooth",6],["ASUS PCE-AXE58BT",69,"PCIe x1 \xB7 Wi-Fi 6E + Bluetooth",7]]],["Ethernet","nic",[["TP-Link TX201",26,"PCIe x1 \xB7 2.5 GbE",5],["ASUS XG-C100C",99,"PCIe x4 \xB7 10 GbE",12]]],["Sound card","audio",[["Creative Sound Blaster Z SE",99,"PCIe x1 \xB7 5.1 channels",7],["ASUS Xonar SE",45,"PCIe x1 \xB7 5.1 channels",5]]],["Capture card","capture",[["Elgato 4K60 Pro MK.2",219,"PCIe x4 \xB7 HDMI capture",12],["AVerMedia Live Gamer 4K GC573",199,"PCIe x4 \xB7 HDMI capture",12],["Elgato HD60 X",149,"External USB \xB7 HDMI capture",5]]],["USB expansion","usb",[["StarTech PEXUSB3S4V",48,"PCIe x1 \xB7 4 USB-A",8],["Inateck KT4001",24,"PCIe x1 \xB7 4 USB-A",8]]],["External drive","portable",[["Samsung T7 Shield 1 TB",99,"USB-C \xB7 rugged SSD"],["SanDisk Extreme Portable 2 TB",169,"USB-C \xB7 portable SSD"]]],["Optical drive","optical",[["ASUS ZenDrive U9M",39,"External USB DVD writer"],["LG GP65NB60",29,"External USB DVD writer"]]],["Display","screen",[["AOC 24G2",149,"24 class \xB7 1080p \xB7 144 Hz"],["LG UltraGear 27GP850-B",299,"27 in \xB7 1440p \xB7 165 Hz"],["Dell UltraSharp U2723QE",469,"27 in \xB7 4K \xB7 60 Hz"],["Alienware AW3423DWF",749,"34 in \xB7 3440 \xD7 1440 \xB7 165 Hz OLED"]]],["Keyboard","keys",[["Keychron K2 V2",79,"75% \xB7 mechanical"],["Logitech G Pro X TKL",149,"Tenkeyless \xB7 wireless"],["Razer Huntsman Mini",89,"60% \xB7 optical"],["Logitech MX Keys S",109,"Full size \xB7 wireless"]]],["Mouse","mouse",[["Logitech G305",39,"Wireless \xB7 6 buttons"],["Logitech G502 HERO",49,"Wired \xB7 adjustable weights"],["Razer DeathAdder V3 Pro",119,"Wireless \xB7 ergonomic"]]],["Headset","headset",[["HyperX Cloud III",89,"Wired \xB7 detachable microphone"],["Logitech G733",119,"Wireless \xB7 RGB"],["SteelSeries Arctis Nova 7",149,"Wireless \xB7 Bluetooth"]]],["Speakers","speakers",[["Creative Pebble V3",39,"2.0 \xB7 USB-C"],["Edifier R1280T",119,"2.0 \xB7 powered bookshelf"]]],["Microphone","mic",[["HyperX QuadCast",99,"USB \xB7 condenser"],["Shure MV7",229,"USB / XLR \xB7 dynamic"],["Blue Yeti",109,"USB \xB7 condenser"]]],["Webcam","camera",[["Logitech C920s",59,"1080p \xB7 privacy shutter"],["Insta360 Link",219,"4K \xB7 gimbal"],["Razer Kiyo",69,"1080p \xB7 ring light"]]],["Controller","pad",[["Xbox Wireless Controller",59,"Bluetooth \xB7 asymmetric sticks"],["Sony DualSense",69,"USB-C \xB7 symmetrical sticks"]]],["Power backup","ups",[["APC Back-UPS BX950MI",119,"950 VA \xB7 520 W \xB7 230 V"],["APC Back-UPS BX1600MI",219,"1600 VA \xB7 900 W \xB7 230 V"]]],["Desk mat","mat",[["SteelSeries QcK Large",19,"450 \xD7 400 mm"],["Razer Gigantus V2 XXL",39,"940 \xD7 410 mm"]]]],ml=["Core parts","Drives","Cooling & lighting","Expansion","Desk setup"],as=i=>i<8?0:i<11?1:i<16?2:i<21?3:4,ff=cf.map(([i])=>i);function uf(i,e){for(let[,t,n]of cf)i.push(n?n.map(([r,s,o,a=0,l=0],c)=>({name:r,price:s,detail:o,watts:a,tb:l,kind:t,variant:c})):i[4].map(r=>({...r,kind:t,watts:7,detail:"M.2 2280 \xB7 PCIe 4.0 NVMe"}))),e.push(r=>r.detail)}var Pt=(i,e,t,n,r)=>({name:i,price:e,cores:t,threads:n,watts:r,socket:i.startsWith("AMD")?"AM5":"LGA1700"}),mr=(i,e,t,n,r,s)=>({name:"MSI "+i,price:e,socket:t,ddr:n,size:r,slots:s}),qn=(i,e,t,n,r,s)=>({name:i,price:e,gb:t,ddr:n,speed:r,cl:s}),gr=(i,e,t,n,r,s,o)=>({name:"ASUS "+i,price:e,vram:t,length:n,watts:r,recommended:s,plug:o}),$n=(i,e,t)=>({name:i,price:e,tb:t}),io=(i,e,t)=>({name:"Corsair "+i,price:e,capacity:t}),xr=(i,e,t,n,r)=>({name:i,price:e,size:t,gpuMax:n,coolerMax:r}),gl=(i,e,t)=>({name:"Noctua "+i,price:e,height:t}),Zt=[[Pt("AMD Ryzen 5 7600",179,6,12,88),Pt("Intel Core i5-13400",169,10,16,154),Pt("AMD Ryzen 7 7700",269,8,16,88),Pt("AMD Ryzen 5 7600X",199,6,12,142),Pt("AMD Ryzen 7 7800X3D",379,8,16,162),Pt("AMD Ryzen 9 7900",349,12,24,88),Pt("Intel Core i5-12400F",109,6,12,117),Pt("Intel Core i5-13600K",239,14,20,181),Pt("Intel Core i7-13700K",319,16,24,253)],[mr("PRO B650M-A WIFI",149,"AM5",5,"mATX",2),mr("PRO B760-P WIFI DDR4",139,"LGA1700",4,"ATX",2),mr("MAG B650 TOMAHAWK WIFI",199,"AM5",5,"ATX",3),mr("PRO B760M-A WIFI DDR4",129,"LGA1700",4,"mATX",2),mr("MAG B760 TOMAHAWK WIFI",179,"LGA1700",5,"ATX",3)],[qn("Corsair Vengeance 32 GB",99,32,5,6e3,30),qn("Corsair Vengeance LPX 16 GB",39,16,4,3200,16),qn("Kingston Fury Beast 16 GB",59,16,5,5200,40),qn("G.Skill Flare X5 64 GB",199,64,5,6e3,30),qn("Kingston Fury Beast 32 GB",69,32,4,3200,16),qn("G.Skill Ripjaws V 64 GB",119,64,4,3200,16)],[gr("Dual RTX 4060",299,8,227.2,115,550,8),gr("TUF RTX 4080 SUPER OC",1099,16,348.2,320,850,16),gr("Dual RTX 4070 SUPER EVO OC",619,12,227.2,220,750,16),gr("Dual RTX 5060 OC Advanced",329,8,228,145,550,8),gr("Dual RTX 3060 V2 OC",259,12,200,170,650,8)],[$n("Samsung 980 PRO 1 TB",89,1),$n("WD Black SN850X 2 TB",149,2),$n("Samsung 990 PRO 2 TB",169,2),$n("Crucial T500 1 TB",79,1),$n("WD Black SN850X 4 TB",299,4),$n("Kingston NV2 500 GB",39,.5)],[io("RM650",89,650),io("RM850e",129,850),io("RM750e",109,750),io("RM1000e",169,1e3)],[xr("Corsair 4000D Airflow",99,"ATX",360,170),xr("Fractal Meshify C Mini",89,"mATX",315,172),xr("Fractal Pop Air",89,"ATX",405,170),xr("Cooler Master Q300L",49,"mATX",360,159)],[gl("NH-U12S redux",55,158),gl("NH-D15S",99,160),gl("NH-U9S",65,125)]];Zt[0].push(...[["5600",109,6,12,88],["5700X",149,8,16,88],["5800X3D",279,8,16,142]].map(([i,...e],t)=>({...Pt("AMD Ryzen "+(t?7:5)+" "+i,...e),socket:"AM4",noVideo:!0})),Pt("AMD Ryzen 5 8600G",169,6,12,88),Pt("AMD Ryzen 7 8700G",249,8,16,88),Pt("AMD Ryzen 7 9700X",299,8,16,88),Pt("AMD Ryzen 7 9800X3D",479,8,16,162),Pt("AMD Ryzen 9 9950X",549,16,32,230),Pt("Intel Core i5-14400F",169,10,16,148),Pt("Intel Core i7-14700K",359,20,28,253),Pt("Intel Core i9-14900K",449,24,32,253));Zt[1].push(...[["ASUS TUF GAMING B550-PLUS WIFI II",139,"AM4",4,"ATX",2],["Gigabyte B550M DS3H rev 1.5",89,"AM4",4,"mATX",2],["ASRock B650M Pro RS WiFi",139,"AM5",5,"mATX",3],["Gigabyte B650 EAGLE AX",159,"AM5",5,"ATX",3],["ASUS PRIME B760-PLUS",139,"LGA1700",5,"ATX",3]].map(([i,...e])=>({...mr(i,...e),name:i})));Zt[2].push(qn("Corsair Vengeance RGB 64 GB",209,64,5,6e3,30),qn("G.Skill Trident Z5 RGB 32 GB",129,32,5,6400,32),qn("Corsair Vengeance RGB Pro 32 GB",79,32,4,3600,18));Zt[3].push(...[["Sapphire PULSE Radeon RX 7600",249,8,240,185,550,8],["Sapphire PULSE Radeon RX 7800 XT",489,16,280,266,700,"2 \xD7 8"],["Sapphire PULSE Radeon RX 9070 XT",659,16,320,304,750,"2 \xD7 8"],["ASRock Intel Arc B570 Challenger OC",219,10,249,150,600,8],["ASRock Intel Arc B580 Challenger OC",279,12,249,190,650,8],["NVIDIA GeForce RTX 5070 FE",549,12,242,250,650,16],["NVIDIA GeForce RTX 5080 FE",999,16,304,360,850,16],["NVIDIA GeForce RTX 5090 FE",1999,32,304,575,1e3,16]].map(([i,...e])=>({...gr(i,...e),name:i})),{name:"Integrated graphics",integrated:!0,price:0,watts:0});Zt[4].push($n("Samsung 990 PRO 4 TB",319,4),$n("Lexar NM790 2 TB",129,2),$n("Kingston KC3000 1 TB",89,1));Zt[5].push({name:"Seasonic Focus GX-750",price:115,capacity:750},{name:"be quiet! Pure Power 12 M 850W",price:139,capacity:850},{name:"MSI MAG A650GL",price:79,capacity:650});Zt[6].push(xr("Fractal North TG",139,"ATX",355,170),xr("Fractal Pop Mini Air",99,"mATX",365,170));Zt[7].push({name:"ARCTIC Liquid Freezer III 240",price:89,rad:38},{name:"NZXT Kraken 240",price:139,rad:27},{name:"Thermalright Peerless Assassin 120 SE",height:155,price:39});var _r=[i=>`${i.socket} \xB7 ${i.cores} cores / ${i.threads} threads \xB7 ${i.watts} W allowance`,i=>`${i.socket} \xB7 DDR${i.ddr} \xB7 ${i.size} \xB7 ${i.slots} M.2`,i=>`DDR${i.ddr}-${i.speed} \xB7 CL${i.cl} \xB7 2 \xD7 ${i.gb/2} GB`,i=>i.integrated?"Uses the CPU graphics engine and shared RAM":`${i.vram} GB \xB7 ${i.length} mm \xB7 ${i.watts} W \xB7 ${i.plug}-pin \xB7 ${i.recommended} W PSU`,i=>"M.2 2280 \xB7 PCIe 4.0 NVMe",i=>`${i.capacity} W \xB7 ATX \xB7 80 PLUS Gold`,i=>`${i.size} \xB7 GPU \u2264 ${i.gpuMax} mm \xB7 cooler \u2264 ${i.coolerMax} mm`,i=>i.rad?`240 mm liquid \xB7 ${i.rad} mm radiator`:`${i.height} mm \xB7 air \xB7 AM4 / AM5 / LGA1700`];uf(Zt,_r);var _i=Zt.map((i,e)=>e<8?0:null),ls=i=>Zt.map((e,t)=>e[i[t]]);function Yn(i,e={}){let t=ls(i),[n,r,s,o,a,l,c,u]=t,h=[],f=(y,R,w,b=!1)=>h.push({a:y,b:R,message:w,advisory:b}),d=t.reduce((y,R)=>y+(R?e[R.name]??R.price:0),0),x=t.slice(8).reduce((y,R)=>y+(R?.watts||0),0)+(u?.rad?10:0),S=n&&o?n.watts+o.watts+75+x:null,m=t.reduce((y,R)=>y+(R?.tb||0),0),p=u?.rad&&c?.name.includes("Q300L")?u.rad+25:0,C=r?r.slots-+!!a-+!!t[8]:null;o?.integrated&&(n?.noVideo||n?.name.endsWith("F"))&&f(0,3,"This CPU has no integrated graphics. Add a graphics card or change CPU.");let E=t.map((y,R)=>y?.detail?.startsWith("PCIe")?R:null).filter(y=>y!==null);if(r&&E.length>(r.size==="mATX"?1:2))for(let y of E)f(1,y,"Multiple PCIe cards may overlap. Check available lanes and slot spacing.",!0);u?.rad&&c?.name.includes("Mini")&&s?.name.includes("RGB")&&f(7,2,"Check tall RGB memory against the top radiator before buying.",!0),c?.name.includes("Q300L")&&t[11]?.detail.includes("triple")&&f(6,11,"Only two front fan positions. Split the kit across mounting locations.",!0);let _=S&&l?l.capacity-S:null,g=o&&!o.integrated&&c?Math.round((c.gpuMax-p-o.length)*10)/10:null,v=u?.height&&c?c.coolerMax-u.height:null;return n&&r&&n.socket!==r.socket&&f(0,1,`The CPU needs ${n.socket}. Choose a ${n.socket} board or a ${r.socket} processor.`),r&&s&&r.ddr!==s.ddr&&f(1,2,`Choose DDR${r.ddr} memory for this board. DDR${s.ddr} will not fit.`),r?.size==="ATX"&&c?.size==="mATX"&&f(1,6,"Choose a Micro-ATX board or a larger ATX case."),g<0&&f(3,6,`The GPU is ${-g} mm too long. Choose a case with at least ${o.length+p} mm of clearance.`),v<0&&f(7,6,`The cooler is ${-v} mm too tall. Choose a lower cooler or a wider case.`),l&&o&&l.capacity<o.recommended&&f(3,5,`${o.name.split(" ")[0]} recommends ${o.recommended} W for this GPU. The selected PSU supplies ${l.capacity} W.`),_<0&&f(0,5,`Estimated load exceeds supply by ${-_} W. Increase PSU capacity.`),{cost:d,prices:e,load:S,spare:_,clearance:g,height:v,parts:t,errors:h,storage:m,optionalWatts:x,freeSlots:C,count:t.slice(0,8).filter(Boolean).length}}var ro=["Prepare","Mainboard","Mount","Cooling","Cables","Graphics","First boot"];function xl(i){let e=i.size==="ATX"?351:315;return[[137,85],[388,e],[137,e],[388,85],[137,216],[388,216],[260,85],[260,e],...i.size==="ATX"?[[260,216]]:[]]}function _l(i,e=!1){let[t,n,r,s,o,a,l,c]=i,u=!!c.rad,h=c.name.includes("Kraken"),f=n.socket==="AM4",d=u&&!h&&n.socket==="LGA1700",x=u&&l.name.includes("Q300L"),S=xl(n),m=[],p=0;function C(y,R,w,b,L,U="place",k="case",G=null){m.push({phase:p,id:y,title:R,text:w,tool:b,targets:L,mode:U,scene:k,index:G})}function E(y,R,w,b,L,U){C(y,R,w,b,[[310,240,L]],"plug","ports",U)}let _=(y,R,w,b,L="case",U)=>C(y,R,w,"Phillips driver",b,"driver",L,U),g="Check your exact manuals for mounting holes, connector locations and screw sizes. The workbench uses a practice layout.";_("open","Open the case","Start with the PSU switched off and unplugged. Use a clean, static-safe workspace. Support the panel and bring the screwdriver to each fastener.",[[83,54],[83,459]],"case",6),C("panel","Lift the panel","Slide the panel clear and rest it on a padded surface. Remove the accessory box and sort the case, board and drive screws by thread.","Lift off",[[316,252,"Lift panel"]],"slide","case",6),C("posts","Set standoffs",`Match each brass standoff to a plated hole on the ${n.size} board. Remove extra posts that could touch its underside. ${g}`,"Brass standoff",S,"place","case",1),C("shield","Fit rear I/O","Align the rear ports with the opening. For a separate shield, seat it before mounting the board. An integrated shield travels with the motherboard.","I/O shield",[[103,151,"Rear opening"]],"place","case",1),p=1,d&&C("backplate","Support the socket","Support the socket backplate on flat padding before fitting the ARCTIC contact frame.","Support pad",[[310,246,"Socket"]],"place","cpu",7),C("lever","Open the socket",`Rest the board on its box, then release the ${n.socket} lever. ${f?"Raise it fully. The processor has delicate underside pins.":"Lift the load plate as shown in the board manual. Keep fingers away from the socket contacts."}`,"Release latch",[[433,238,"Lift lever"]],"slide","cpu",0),C("cpu","Seat the CPU","Match the gold corner triangle to the socket marker and align the notches. Lower the CPU straight in by its edges. If it rocks or resists, lift and realign it.","Processor",[[310,246,"Align triangles"]],"place","cpu",0),d?(C("frame","Align contact frame","With the CPU in place and the backplate supported, follow the ARCTIC LGA1700 diagram to remove the stock retention mechanism. Save the original parts. Align the frame over the CPU.","Contact frame",[[310,246,"Align frame"]],"place","cpu",7),_("lock","Fasten the frame","Follow the ARCTIC tightening sequence and torque instructions. Keep the backplate supported until the frame is secure.",[[191,125],[429,367],[429,125],[191,367]],"cpu",7)):C("lock","Lock the socket",f?"Verify that the processor sits flat and lower the retention lever.":"Close the load plate and secure the lever under its catch. Follow the socket instructions for the protective cap and keep it for service.","Lock lever",[[433,238,"Latch socket"]],"slide","cpu",0);for(let y of[4,8])if(i[y]){let R=y===4?239:295;C("ssd"+y,"Insert the SSD","Check the slot supports NVMe and set the retainer to 2280. Remove the heatsink if fitted. Align the notch and slide the drive in at about 30 degrees.","M.2 drive",[[247,R,"M.2 socket"]],"place","board",y),_("retain"+y,"Secure the SSD","Lower the free end and secure it using the supplied screw or tool-free latch. Peel any thermal pad liner before refitting the heatsink.",[[176,R]],"board",y)}C("clips","Open the clips","For this practice board, use A2 and B2 first. Check your manual for the preferred pair. Open only the movable latches on those slots.","Open latch",[[330,103,"A2"],[368,103,"B2"]],"slide","ram",2);for(let[y,R]of[["A2",330],["B2",368]])C("ram"+y,"Fit memory "+y,`Align the offset notch with the ridge in ${y}. Press evenly at both ends until the latches engage. Verify that the module is level.`,"Memory stick",[[R,165,y]],"place","ram",2);d||C("bracket","Fit the cooler kit",`Select the ${t.socket} hardware. Follow the cooler guide for the correct backplate, spacers and mounting bars. ${t.socket==="AM5"?"Keep the stock AM5 backplate in place.":""}`,"Mounting bars",[[182,165,"Left bar"],[295,165,"Right bar"]],"place","board",7),p=2,C("psu","Slide in the PSU","Use only cables approved for this exact power supply. Attach needed modular leads before insertion. Aim the intake at a clear, filtered vent and keep the AC cord disconnected.","Power supply",[[183,427,"PSU bay"]],"place","case",5),_("psuscrews","Secure the PSU","Use the four correct PSU screws through the rear mounting plate. Start each screw gently by hand and tighten evenly.",[[130,139],[490,368],[130,368],[490,139]],"rear",5),C("route","Route the leads","Feed the CPU power cable through the top opening before the board blocks access. Route the main ATX lead through the side opening and leave slack.","Route cable",[[164,48,"CPU lead"],[431,196,"ATX lead"]],"place","case",5),C("mount","Lower the board","Support the board by its edges. Guide the rear ports through the I/O opening. Lower it onto the standoffs without dragging it. Check that every hole lines up.","Motherboard",[[257,197,"Board tray"]],"place","case",1),_("screws","Screw down the board","Start each board screw loosely in its standoff. Work across opposite corners, then snug each screw just until secure. Stop if the board bends or a screw resists.",S,"case",1);for(let y of[9,10])i[y]&&(C("drive"+y,"Install the drive","Secure the drive in a matching tray using the case rails or drive screws. Leave the SATA connectors accessible from the cable side.","Drive tray",[[y===9?431:365,426,"Drive bay"]],"place","case",y),E("data"+y,"Attach SATA data","Connect the narrow, L-shaped data cable from the drive to an enabled motherboard SATA port.","SATA data","SATA",y),E("power"+y,"Power the drive","Connect the wider keyed power socket to the PSU peripheral harness.","Drive power","SATA power",y));if(p=3,u&&(C("rad","Fit the radiator",`Use the ${x?"front":"top"} mount. Fit both fans following the airflow arrows. Use the supplied screws of the right length. Keep the top of the radiator above the pump and avoid tight tube bends.`,"Radiator",[[x?491:271,x?240:44,"Radiator mount"]],"place","case",7),_("radiator","Bolt the radiator","Start opposite corners and secure all mounting positions in the cooler guide. Keep screw tips clear of the radiator channels.",[[128,156],[492,363],[492,156],[128,363],[279,156],[341,363],[341,156],[279,363]],"radiator",7),h||C("pwm","Fit the pump lead","For the Liquid Freezer III practice path, attach the single combined PWM control lead to the pump before mounting.","PWM harness",[[242,168,"Pump connector"]],"place","case",7)),C("film","Remove the cover","Remove any plastic film or protective cover from the cooler base. Check for a factory coating before touching the paste syringe. Never add fresh paste over existing paste.","Remove cover",[[310,238,"Uncover base"]],"slide","cpu",7),!e){let y=i[14]?.name.includes("NT-H2")||!i[14]&&c.name.startsWith("Noctua");C("paste","Apply thermal paste",`For practice, both surfaces are clean and dry. ${y?"For this Noctua paste exercise, place four small dots near the corners and one larger dot in the center.":"Place a small dot in the center for this exercise. Follow your compound\u2019s instructions for the actual amount and pattern."} Never put paste on socket contacts.`,"Paste syringe",y?[[248,184],[372,184],[248,308],[372,308],[310,246]]:[[310,246,"Dispense paste"]],"paste","cpu",i[14]?14:7)}if(C("sink",u?"Seat the pump":"Seat the cooler",u?"Lower the cold plate evenly over the CPU. Keep the hoses clear of the fans.":"Align the heatsink with its mounts. Lower it straight onto the CPU. Leave clearance for RAM and aim airflow toward the exhaust.","Cooler",[[240,165,"CPU mount"]],"place","case",7),_("tension","Balance pressure","Alternate a few turns at a time between opposite fasteners. Use the stop or torque specified by the cooler maker. Refit the fan clips if removed.",h?[[213,151],[407,341],[407,151],[213,341]]:[[196,246],[424,246]],"heatsink",7),E("cpuFan","Connect cooling",h?"Route the pump tach lead to the monitored CPU fan header. Connect the radiator fans to the supplied harness.":u?"Connect the combined PWM lead to the CPU fan header for this single-cable setup.":"Connect the CPU cooler fan to the monitored CPU fan header. For twin fans, use the supplied splitter within the header rating.","CPU cooling","CPU_FAN",7),h&&(E("pumpPower","Power the pump","Connect the Kraken breakout cable to a PSU SATA power lead.","Pump power","SATA power",7),E("pumpUsb","Connect pump USB","Align the keyed internal USB connector for pump control.","Pump USB","USB 2.0",7)),i[11]){let y=i[11].detail.includes("triple")?3:1;for(let R=0;R<y;R++)C("fanFit"+R,"Position fan "+(R+1),"Orient the airflow arrows before sliding the fan into the mount. Use front intake and rear exhaust for this exercise.","Case fan",[[310,246,"Fan frame"]],"place","fan",11),_("fans"+R,`Mount fan ${R+1}`,"Match the airflow arrows to the intended intake or exhaust. Start the four fan screws in a cross pattern. Confirm that the blades spin freely.",[[186,129],[434,363],[434,129],[186,363]],"fan",11)}if(i[12]){C("hub","Mount the fan hub","Secure the hub behind the tray. Check the fan current limit per port and total load before connecting the fans.","Fan hub",[[425,290,"Hub mount"]],"place","case",12),E("hubPower","Power the hub","Connect the powered fan controller to the PSU peripheral lead.","Hub power","SATA power",12);let y=i[12].name.includes("Commander");E("hubSignal","Connect the hub",y?"Connect the Commander Core XT USB cable to an available internal USB 2.0 header.":"Connect the speed-control cable to a system fan header. Use the marked speed-sensing port for the first fan.",y?"Hub USB":"Hub PWM",y?"USB 2.0":"SYS_FAN",12)}for(let y of[...x?[]:["Intake"],"Exhaust",...i[11]?Array.from({length:i[11].detail.includes("triple")?3:1},(R,w)=>"Extra "+(w+1)):[]])E("case"+y,y+" fan","Follow the plastic guide on the fan plug. Use an available chassis header or a rated hub. Use a compatible splitter if needed. The practice case includes intake and exhaust fans.",y+" motor",i[12]?"Fan hub":"SYS_FAN",y.startsWith("Extra")?11:6);if(i[11]?.detail.includes("triple")&&E("rgbFans","Wire fan lighting","Connect the lighting harness to its matching controller. Keep motor power separate.","RGB lead","RGB hub",11),i[13]){C("light","Place lighting","Secure the strips along the frame away from fan blades and vents.","Light strip",[[529,253,"Front edge"]],"place","case",13);let y=i[13].name.includes("Corsair");E("rgb","Connect lighting",y?"Use the matching controller ports, then attach SATA power and the internal USB 2.0 cable.":"Check the arrow and voltage. A 5 V addressable plug must never go on a 12 V RGB header.","LED strip",y?"Node PRO":"ARGB 5V",13)}p=4,E("eps","Power the CPU","Use the CPU cable marked EPS or CPU. Join its 4+4 halves for the primary eight-pin socket. Check the manual for any additional CPU power sockets.","EPS 4+4","CPU_PWR",5),E("atx","Power the board","Support the board and press the big 24-pin plug straight in until its latch engages. Check the PSU end too.","Main power","ATX 24",1);for(let[y,R,w]of[["sw","Power switch","PWR_SW"],["reset","Reset switch","RESET"],["led","Power LED","PLED"],["disk","Drive LED","HDD_LED"]])E(y,R,"Use the exact front-panel diagram in the board manual. "+(y==="sw"||y==="reset"?"Switches have no polarity.":"Match LED positive and negative markings.")+" Skip absent leads on a real case.",R,w,6);if(E("audio","Connect front audio","Find the keyed front audio header near the lower board edge. It may be labeled AAFP or JAUD1.","HD AUDIO","HD_AUDIO",6),E("usb","Connect front USB","Match the wide front USB 3 cable to the shrouded internal USB header. Line up the blocked pin before inserting. Connect any separate USB 2 lead to its own keyed header. For USB-C, check for a compatible internal Type-E header.","USB 3 cable","USB 3.x",6),p=5,!s.integrated){C("slots","Open the GPU bay","Identify the top full-length PCIe slot. Remove the corresponding rear slot covers for the width of the card. Release the slot latch.","Remove covers",[[99,277,"Slot covers"],[365,264,"PCIe latch"]],"slide","case",3),C("gpu","Seat the GPU","Align the rear bracket and connector. Press straight down with even pressure until the latch engages. Keep the card supported.","Graphics card",[[253,267,"Top PCIe slot"]],"place","case",3),_("gpuLock","Secure the bracket","Fasten the rear bracket to the chassis. Use the mounting points on the actual bracket and support heavy cards.",[[99,256],[99,299]],"case",3),i[15]&&C("brace","Support the GPU","Set the support under a rigid edge without pushing the card upward or obstructing its fans.","GPU brace",[[376,325,"Card edge"]],"place","case",15);let y=s.plug===16;for(let R=0;R<(String(s.plug).includes("\xD7")?2:1);R++)E("gpuWire"+R,"Power the GPU",y?"Use a compatible 16-pin cable or the supplied adapter with all required inputs. Seat it fully with no visible gap and avoid a sharp bend at the plug.":"Use a PCIe 6+2 lead for each eight-pin input. Follow the PSU and GPU manuals for separate cable requirements. Never use an EPS cable.",y?"GPU 16-pin":"PCIe lead "+(R+1),y?"16-pin GPU":"PCIe 6+2",3)}for(let y=16;y<=20;y++)i[y]?.detail.startsWith("PCIe")&&(C("card"+y,"Fit expansion card",`Check for a free ${i[y].detail.split(" \xB7 ")[0]} compatible slot and sufficient space below the GPU. Remove its slot cover and seat the card.`,"PCIe card",[[246,307,"Expansion slot"]],"place","case",y),_("cardLock"+y,"Lock the bracket","Secure the bracket with its screw. Check for any auxiliary power requirements in the card manual.",[[100,324]],"case",y),y===16&&E("bt","Connect Bluetooth","Connect the Wi-Fi card\u2019s Bluetooth lead to an available internal USB header. Attach antennas to the rear after closing the case.","Bluetooth","USB 2.0",16));C("ties","Dress the cables","Route slack behind the tray. Add ties without crushing wires. Keep all cables away from fan blades, sharp edges and hot surfaces.","Cable tie",[[427,101],[428,247],[430,392]],"place","case",6),p=6,E("display","Connect the display","Connect a compatible display cable and choose its input on the monitor. "+(s.integrated?"The selected CPU supplies graphics through the motherboard.":"Use the outputs on the discrete card for this build."),"Display",s.integrated?"Board video":"GPU video",i[23]?23:3),C("input","Attach input devices","Plug in the keyboard and mouse or their receivers. Use a wired keyboard for setup if wireless pairing needs software.","USB devices",[[184,201,"Keyboard"],[436,201,"Mouse"]],"place","boot",24),i[31]&&C("ups","Set up backup power","Check wall load against both the UPS watt and VA ratings. Allow room for ventilation.","UPS",[[310,201,"Power station"]],"place","device",31),i[32]&&C("mat","Set up the desk","Lay the desk mat flat. Keep the PC on a stable surface with all intake vents clear.","Desk mat",[[310,404,"Desk surface"]],"place","boot",32),C("mains","Restore power","Once the interior is clear and dry, connect the correct mains lead to a grounded outlet or suitable UPS. Set the PSU switch to I. Keep hands out of the case.","Power cord",[[227,235,"Connect AC"],[417,238,"Switch to I"]],"slide","power",5),C("start","Press power","Slide the power switch to start the simulated PC. Allow time for memory training. Initial starts can take several minutes and include restarts.","Power button",[[508,43,"Start PC"]],"slide","case",6),C("os","Connect boot media","After POST, verify the memory, storage, CPU temperature and fan readings in firmware. If cooling looks wrong, power down. Otherwise insert the OS installer and select it in the boot menu. Verify the target disk before installing.","USB installer",[[310,201,"USB port"]],"place","boot"),C("refit","Replace the cover","After testing, shut down and unplug the system again. Slide the panel into its guides without pinching wires.","Side panel",[[310,248,"Case rails"]],"place","case",6),_("close","Refit the panels","Tighten each fastener by hand until snug. Reconnect power only after securing the panels.",[[83,54],[83,459]],"case",6);let v=[[19,"Video capture","Connect the HDMI source to HDMI IN and the display to OUT. Connect USB capture devices to a suitable high-speed port."],[21,"External storage","Connect the portable drive with its data cable. Eject the volume in the OS before unplugging."],[22,"Optical drive","Attach the supplied USB power and data cable. Keep the tray clear."],[26,"Headset","Connect the headset to its matching audio port or USB receiver. Choose the correct input and output in the OS."],[27,"Speakers","Connect the audio source and the speaker power lead. Start with volume low."],[28,"Microphone","Connect the USB microphone, or use an appropriate interface for XLR. Select the microphone as the input device."],[29,"Webcam","Mount the camera on the display. Connect its USB lead and check camera permissions."],[30,"Controller","Use a compatible data cable or pair over Bluetooth after installing drivers."]];v.some(([y])=>i[y])&&C("desktop","Connect peripherals","With the panels secured, reconnect power and boot the installed OS for the following accessory setup exercise.","Power button",[[508,43,"Power up"]],"slide","case",6);for(let[y,R,w]of v)i[y]&&C("desk"+y,R,w,"Accessory",[[310,201,"Connect device"]],"place","device",y);return m}var kf=0,ec=1,zf=2;var tc=1,ra=2,Vn=3,ti=0,Lt=1,hn=2,fi=0,ji=1,nc=2,ic=3,rc=4,Vf=5,Ci=100,Hf=101,Gf=102,Wf=103,Xf=104,qf=200,$f=201,Yf=202,Zf=203,Co=204,Eo=205,Jf=206,Kf=207,jf=208,Qf=209,eu=210,tu=211,nu=212,iu=213,ru=214,sa=0,oa=1,aa=2,Qi=3,la=4,ca=5,fa=6,ua=7,da=0,su=1,ou=2,ui=0,au=1,lu=2,cu=3,fu=4,uu=5,du=6,hu=7;var sc=300,rr=301,sr=302,ha=303,pa=304,Os=306,Ro=1e3,Ti=1001,Po=1002,Jt=1003,pu=1004;var ks=1005;var Tn=1006,ma=1007;var Li=1008;var In=1009,oc=1010,ac=1011,Gr=1012,ga=1013,Di=1014,Ln=1015,Wr=1016,xa=1017,_a=1018,Xr=1020,lc=35902,cc=35899,fc=1021,uc=1022,pn=1023,Ur=1026,qr=1027,ya=1028,va=1029,dc=1030,Sa=1031;var Ma=1033,zs=33776,Vs=33777,Hs=33778,Gs=33779,ba=35840,wa=35841,Aa=35842,Ta=35843,Ca=36196,Ea=37492,Ra=37496,Pa=37808,Ia=37809,La=37810,Da=37811,Ua=37812,Fa=37813,Ba=37814,Na=37815,Oa=37816,ka=37817,za=37818,Va=37819,Ha=37820,Ga=37821,Wa=36492,Xa=36494,qa=36495,$a=36283,Ya=36284,Za=36285,Ja=36286;var vs=2300,Io=2301,To=2302,Xl=2400,ql=2401,$l=2402;var mu=3200,gu=3201;var Ka=0,xu=1,di="",bt="srgb",er="srgb-linear",Ss="linear",ft="srgb";var Ki=7680;var Yl=519,_u=512,yu=513,vu=514,hc=515,Su=516,Mu=517,bu=518,wu=519,Zl=35044;var pc="300 es",An=2e3,Ms=2001;var ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],df=1234567,gs=Math.PI/180,Fr=180/Math.PI;function $r(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dt[i&255]+Dt[i>>8&255]+Dt[i>>16&255]+Dt[i>>24&255]+"-"+Dt[e&255]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[t&63|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[n&255]+Dt[n>>8&255]+Dt[n>>16&255]+Dt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function mc(i,e){return(i%e+e)%e}function Rd(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Pd(i,e,t){return i!==e?(t-i)/(e-i):0}function xs(i,e,t){return(1-t)*i+t*e}function Id(i,e,t,n){return xs(i,e,1-Math.exp(-t*n))}function Ld(i,e=1){return e-Math.abs(mc(i,e*2)-e)}function Dd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ud(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Fd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Bd(i,e){return i+Math.random()*(e-i)}function Nd(i){return i*(.5-Math.random())}function Od(i){i!==void 0&&(df=i);let e=df+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kd(i){return i*gs}function zd(i){return i*Fr}function Vd(i){return(i&i-1)===0&&i!==0}function Hd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Gd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wd(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),x=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*x,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*x,a*c);break;case"ZYZ":i.set(l*x,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Lr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ui={DEG2RAD:gs,RAD2DEG:Fr,generateUUID:$r,clamp:Ze,euclideanModulo:mc,mapLinear:Rd,inverseLerp:Pd,lerp:xs,damp:Id,pingpong:Ld,smoothstep:Dd,smootherstep:Ud,randInt:Fd,randFloat:Bd,randFloatSpread:Nd,seededRandom:Od,degToRad:kd,radToDeg:zd,isPowerOfTwo:Vd,ceilPowerOfTwo:Hd,floorPowerOfTwo:Gd,setQuaternionFromProperEuler:Wd,normalize:Ht,denormalize:Lr},Le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ii=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],d=s[o+1],x=s[o+2],S=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=x,e[t+3]=S;return}if(h!==S||l!==f||c!==d||u!==x){let m=1-a,p=l*f+c*d+u*x+h*S,C=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let g=Math.sqrt(E),v=Math.atan2(g,p*C);m=Math.sin(m*v)/g,a=Math.sin(a*v)/g}let _=a*C;if(l=l*m+f*_,c=c*m+d*_,u=u*m+x*_,h=h*m+S*_,m===1-a){let g=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=g,c*=g,u*=g,h*=g}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[o],f=s[o+1],d=s[o+2],x=s[o+3];return e[t]=a*x+u*h+l*d-c*f,e[t+1]=l*x+u*f+c*h-a*d,e[t+2]=c*x+u*d+a*f-l*h,e[t+3]=u*x-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),h=a(s/2),f=l(n/2),d=l(r/2),x=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h-f*d*x;break;case"YXZ":this._x=f*u*h+c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h+f*d*x;break;case"ZXY":this._x=f*u*h-c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h-f*d*x;break;case"ZYX":this._x=f*u*h-c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h+f*d*x;break;case"YZX":this._x=f*u*h+c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h-f*d*x;break;case"XZY":this._x=f*u*h-c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yl.copy(this).projectOnVector(e),this.sub(yl)}reflect(e){return this.sub(yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yl=new D,hf=new ii,He=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],x=n[8],S=r[0],m=r[3],p=r[6],C=r[1],E=r[4],_=r[7],g=r[2],v=r[5],y=r[8];return s[0]=o*S+a*C+l*g,s[3]=o*m+a*E+l*v,s[6]=o*p+a*_+l*y,s[1]=c*S+u*C+h*g,s[4]=c*m+u*E+h*v,s[7]=c*p+u*_+h*y,s[2]=f*S+d*C+x*g,s[5]=f*m+d*E+x*v,s[8]=f*p+d*_+x*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,x=t*h+n*f+r*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=h*S,e[1]=(r*c-u*n)*S,e[2]=(a*n-r*o)*S,e[3]=f*S,e[4]=(u*t-r*l)*S,e[5]=(r*s-a*t)*S,e[6]=d*S,e[7]=(n*l-c*t)*S,e[8]=(o*t-n*s)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(vl.makeScale(e,t)),this}rotate(e){return this.premultiply(vl.makeRotation(-e)),this}translate(e,t){return this.premultiply(vl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vl=new He;function gc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Au(){let i=bs("canvas");return i.style.display="block",i}var pf={};function Br(i){i in pf||(pf[i]=!0,console.warn(i))}function Tu(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var mf=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gf=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xd(){let i={enabled:!0,workingColorSpace:er,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ft&&(r.r=ei(r.r),r.g=ei(r.g),r.b=ei(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(r.r=Dr(r.r),r.g=Dr(r.g),r.b=Dr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===di?Ss:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Br("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Br("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[er]:{primaries:e,whitePoint:n,transfer:Ss,toXYZ:mf,fromXYZ:gf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:mf,fromXYZ:gf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),i}var nt=Xd();function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var yr,Lo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yr===void 0&&(yr=bs("canvas")),yr.width=e.width,yr.height=e.height;let r=yr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=yr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ei(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qd=0,Nr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=$r(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Sl(r[o].image)):s.push(Sl(r[o]))}else s=Sl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Sl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $d=0,Ml=new D,Xt=class i extends ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ti,r=Ti,s=Tn,o=Li,a=pn,l=In,c=i.DEFAULT_ANISOTROPY,u=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=$r(),this.name="",this.source=new Nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ml).x}get height(){return this.source.getSize(Ml).y}get depth(){return this.source.getSize(Ml).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ro:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case Po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ro:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case Po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=sc;Xt.DEFAULT_ANISOTROPY=1;var st=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],x=l[9],S=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-S)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+S)<.1&&Math.abs(x+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,_=(d+1)/2,g=(p+1)/2,v=(u+f)/4,y=(h+S)/4,R=(x+m)/4;return E>_&&E>g?E<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(E),r=v/n,s=y/n):_>g?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=v/r,s=R/r):g<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(g),n=y/s,r=R/s),this.set(n,r,s,t),this}let C=Math.sqrt((m-x)*(m-x)+(h-S)*(h-S)+(f-u)*(f-u));return Math.abs(C)<.001&&(C=1),this.x=(m-x)/C,this.y=(h-S)/C,this.z=(f-u)/C,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Do=class extends ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Xt(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Nr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Do{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ws=class extends Xt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uo=class extends Xt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wt=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mn):Mn.fromBufferAttribute(s,o),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),so.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),so.copy(n.boundingBox)),so.applyMatrix4(e.matrixWorld),this.union(so)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cs),oo.subVectors(this.max,cs),vr.subVectors(e.a,cs),Sr.subVectors(e.b,cs),Mr.subVectors(e.c,cs),yi.subVectors(Sr,vr),vi.subVectors(Mr,Sr),$i.subVectors(vr,Mr);let t=[0,-yi.z,yi.y,0,-vi.z,vi.y,0,-$i.z,$i.y,yi.z,0,-yi.x,vi.z,0,-vi.x,$i.z,0,-$i.x,-yi.y,yi.x,0,-vi.y,vi.x,0,-$i.y,$i.x,0];return!bl(t,vr,Sr,Mr,oo)||(t=[1,0,0,0,1,0,0,0,1],!bl(t,vr,Sr,Mr,oo))?!1:(ao.crossVectors(yi,vi),t=[ao.x,ao.y,ao.z],bl(t,vr,Sr,Mr,oo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new D,new D,new D,new D,new D,new D,new D,new D],Mn=new D,so=new wt,vr=new D,Sr=new D,Mr=new D,yi=new D,vi=new D,$i=new D,cs=new D,oo=new D,ao=new D,Yi=new D;function bl(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Yi.fromArray(i,s);let a=r.x*Math.abs(Yi.x)+r.y*Math.abs(Yi.y)+r.z*Math.abs(Yi.z),l=e.dot(Yi),c=t.dot(Yi),u=n.dot(Yi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Yd=new wt,fs=new D,wl=new D,Ei=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fs.subVectors(e,this.center);let t=fs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(fs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fs.copy(e.center).add(wl)),this.expandByPoint(fs.copy(e.center).sub(wl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jn=new D,Al=new D,lo=new D,Si=new D,Tl=new D,co=new D,Cl=new D,As=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Al.copy(e).add(t).multiplyScalar(.5),lo.copy(t).sub(e).normalize(),Si.copy(this.origin).sub(Al);let s=e.distanceTo(t)*.5,o=-this.direction.dot(lo),a=Si.dot(this.direction),l=-Si.dot(lo),c=Si.lengthSq(),u=Math.abs(1-o*o),h,f,d,x;if(u>0)if(h=o*l-a,f=o*a-l,x=s*u,h>=0)if(f>=-x)if(f<=x){let S=1/u;h*=S,f*=S,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-x?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=x?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Al).addScaledVector(lo,f),d}intersectSphere(e,t){Jn.subVectors(e.center,this.origin);let n=Jn.dot(this.direction),r=Jn.dot(Jn)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,n,r,s){Tl.subVectors(t,e),co.subVectors(n,e),Cl.crossVectors(Tl,co);let o=this.direction.dot(Cl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Si.subVectors(this.origin,e);let l=a*this.direction.dot(co.crossVectors(Si,co));if(l<0)return null;let c=a*this.direction.dot(Tl.cross(Si));if(c<0||l+c>o)return null;let u=-a*Si.dot(Cl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class i{constructor(e,t,n,r,s,o,a,l,c,u,h,f,d,x,S,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,h,f,d,x,S,m)}set(e,t,n,r,s,o,a,l,c,u,h,f,d,x,S,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=x,p[11]=S,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/br.setFromMatrixColumn(e,0).length(),s=1/br.setFromMatrixColumn(e,1).length(),o=1/br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,x=a*u,S=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+x*c,t[5]=f-S*c,t[9]=-a*l,t[2]=S-f*c,t[6]=x+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,x=c*u,S=c*h;t[0]=f+S*a,t[4]=x*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-x,t[6]=S+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,x=c*u,S=c*h;t[0]=f-S*a,t[4]=-o*h,t[8]=x+d*a,t[1]=d+x*a,t[5]=o*u,t[9]=S-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,x=a*u,S=a*h;t[0]=l*u,t[4]=x*c-d,t[8]=f*c+S,t[1]=l*h,t[5]=S*c+f,t[9]=d*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,x=a*l,S=a*c;t[0]=l*u,t[4]=S-f*h,t[8]=x*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+x,t[10]=f-S*h}else if(e.order==="XZY"){let f=o*l,d=o*c,x=a*l,S=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+S,t[5]=o*u,t[9]=d*h-x,t[2]=x*h-d,t[6]=a*u,t[10]=S*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zd,e,Jd)}lookAt(e,t,n){let r=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),Mi.crossVectors(n,en),Mi.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Mi.crossVectors(n,en)),Mi.normalize(),fo.crossVectors(en,Mi),r[0]=Mi.x,r[4]=fo.x,r[8]=en.x,r[1]=Mi.y,r[5]=fo.y,r[9]=en.y,r[2]=Mi.z,r[6]=fo.z,r[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],x=n[2],S=n[6],m=n[10],p=n[14],C=n[3],E=n[7],_=n[11],g=n[15],v=r[0],y=r[4],R=r[8],w=r[12],b=r[1],L=r[5],U=r[9],k=r[13],G=r[2],$=r[6],J=r[10],ie=r[14],W=r[3],se=r[7],j=r[11],me=r[15];return s[0]=o*v+a*b+l*G+c*W,s[4]=o*y+a*L+l*$+c*se,s[8]=o*R+a*U+l*J+c*j,s[12]=o*w+a*k+l*ie+c*me,s[1]=u*v+h*b+f*G+d*W,s[5]=u*y+h*L+f*$+d*se,s[9]=u*R+h*U+f*J+d*j,s[13]=u*w+h*k+f*ie+d*me,s[2]=x*v+S*b+m*G+p*W,s[6]=x*y+S*L+m*$+p*se,s[10]=x*R+S*U+m*J+p*j,s[14]=x*w+S*k+m*ie+p*me,s[3]=C*v+E*b+_*G+g*W,s[7]=C*y+E*L+_*$+g*se,s[11]=C*R+E*U+_*J+g*j,s[15]=C*w+E*k+_*ie+g*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],x=e[3],S=e[7],m=e[11],p=e[15];return x*(+s*l*h-r*c*h-s*a*f+n*c*f+r*a*d-n*l*d)+S*(+t*l*d-t*c*f+s*o*f-r*o*d+r*c*u-s*l*u)+m*(+t*c*h-t*a*d-s*o*h+n*o*d+s*a*u-n*c*u)+p*(-r*a*u-t*l*h+t*a*f+r*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],x=e[12],S=e[13],m=e[14],p=e[15],C=h*m*c-S*f*c+S*l*d-a*m*d-h*l*p+a*f*p,E=x*f*c-u*m*c-x*l*d+o*m*d+u*l*p-o*f*p,_=u*S*c-x*h*c+x*a*d-o*S*d-u*a*p+o*h*p,g=x*h*l-u*S*l-x*a*f+o*S*f+u*a*m-o*h*m,v=t*C+n*E+r*_+s*g;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/v;return e[0]=C*y,e[1]=(S*f*s-h*m*s-S*r*d+n*m*d+h*r*p-n*f*p)*y,e[2]=(a*m*s-S*l*s+S*r*c-n*m*c-a*r*p+n*l*p)*y,e[3]=(h*l*s-a*f*s-h*r*c+n*f*c+a*r*d-n*l*d)*y,e[4]=E*y,e[5]=(u*m*s-x*f*s+x*r*d-t*m*d-u*r*p+t*f*p)*y,e[6]=(x*l*s-o*m*s-x*r*c+t*m*c+o*r*p-t*l*p)*y,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*d+t*l*d)*y,e[8]=_*y,e[9]=(x*h*s-u*S*s-x*n*d+t*S*d+u*n*p-t*h*p)*y,e[10]=(o*S*s-x*a*s+x*n*c-t*S*c-o*n*p+t*a*p)*y,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*d-t*a*d)*y,e[12]=g*y,e[13]=(u*S*r-x*h*r+x*n*f-t*S*f-u*n*m+t*h*m)*y,e[14]=(x*a*r-o*S*r-x*n*l+t*S*l+o*n*m-t*a*m)*y,e[15]=(o*h*r-u*a*r+u*n*l-t*h*l-o*n*f+t*a*f)*y,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,x=s*h,S=o*u,m=o*h,p=a*h,C=l*c,E=l*u,_=l*h,g=n.x,v=n.y,y=n.z;return r[0]=(1-(S+p))*g,r[1]=(d+_)*g,r[2]=(x-E)*g,r[3]=0,r[4]=(d-_)*v,r[5]=(1-(f+p))*v,r[6]=(m+C)*v,r[7]=0,r[8]=(x+E)*y,r[9]=(m-C)*y,r[10]=(1-(f+S))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=br.set(r[0],r[1],r[2]).length(),o=br.set(r[4],r[5],r[6]).length(),a=br.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],bn.copy(this);let c=1/s,u=1/o,h=1/a;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=u,bn.elements[5]*=u,bn.elements[6]*=u,bn.elements[8]*=h,bn.elements[9]*=h,bn.elements[10]*=h,t.setFromRotationMatrix(bn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=An,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),x,S;if(l)x=s/(o-s),S=o*s/(o-s);else if(a===An)x=-(o+s)/(o-s),S=-2*o*s/(o-s);else if(a===Ms)x=-o/(o-s),S=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=An,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),x,S;if(l)x=1/(o-s),S=o/(o-s);else if(a===An)x=-2/(o-s),S=-(o+s)/(o-s);else if(a===Ms)x=-1/(o-s),S=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},br=new D,bn=new je,Zd=new D(0,0,0),Jd=new D(1,1,1),Mi=new D,fo=new D,en=new D,xf=new je,_f=new ii,fn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _f.setFromEuler(this),this.setFromQuaternion(_f,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kd=0,yf=new D,wr=new ii,Kn=new je,uo=new D,us=new D,jd=new D,Qd=new ii,vf=new D(1,0,0),Sf=new D(0,1,0),Mf=new D(0,0,1),bf={type:"added"},eh={type:"removed"},Ar={type:"childadded",child:null},El={type:"childremoved",child:null},Ct=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=$r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new fn,n=new ii,r=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new je},normalMatrix:{value:new He}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(vf,e)}rotateY(e){return this.rotateOnAxis(Sf,e)}rotateZ(e){return this.rotateOnAxis(Mf,e)}translateOnAxis(e,t){return yf.copy(e).applyQuaternion(this.quaternion),this.position.add(yf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vf,e)}translateY(e){return this.translateOnAxis(Sf,e)}translateZ(e){return this.translateOnAxis(Mf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?uo.copy(e):uo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(us,uo,this.up):Kn.lookAt(uo,us,this.up),this.quaternion.setFromRotationMatrix(Kn),r&&(Kn.extractRotation(r.matrixWorld),wr.setFromRotationMatrix(Kn),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bf),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eh),El.child=e,this.dispatchEvent(El),El.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bf),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,e,jd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,Qd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Ct.DEFAULT_UP=new D(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new D,jn=new D,Rl=new D,Qn=new D,Tr=new D,Cr=new D,wf=new D,Pl=new D,Il=new D,Ll=new D,Dl=new st,Ul=new st,Fl=new st,Ai=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wn.subVectors(e,t),r.cross(wn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){wn.subVectors(r,t),jn.subVectors(n,t),Rl.subVectors(e,t);let o=wn.dot(wn),a=wn.dot(jn),l=wn.dot(Rl),c=jn.dot(jn),u=jn.dot(Rl),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,x=(o*u-a*l)*f;return s.set(1-d-x,x,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qn.x),l.addScaledVector(o,Qn.y),l.addScaledVector(a,Qn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Dl.setScalar(0),Ul.setScalar(0),Fl.setScalar(0),Dl.fromBufferAttribute(e,t),Ul.fromBufferAttribute(e,n),Fl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Dl,s.x),o.addScaledVector(Ul,s.y),o.addScaledVector(Fl,s.z),o}static isFrontFacing(e,t,n,r){return wn.subVectors(n,t),jn.subVectors(e,t),wn.cross(jn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),wn.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Tr.subVectors(r,n),Cr.subVectors(s,n),Pl.subVectors(e,n);let l=Tr.dot(Pl),c=Cr.dot(Pl);if(l<=0&&c<=0)return t.copy(n);Il.subVectors(e,r);let u=Tr.dot(Il),h=Cr.dot(Il);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Tr,o);Ll.subVectors(e,s);let d=Tr.dot(Ll),x=Cr.dot(Ll);if(x>=0&&d<=x)return t.copy(s);let S=d*c-l*x;if(S<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(Cr,a);let m=u*x-d*h;if(m<=0&&h-u>=0&&d-x>=0)return wf.subVectors(s,r),a=(h-u)/(h-u+(d-x)),t.copy(r).addScaledVector(wf,a);let p=1/(m+S+f);return o=S*p,a=f*p,t.copy(n).addScaledVector(Tr,o).addScaledVector(Cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},ho={h:0,s:0,l:0};function Bl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=nt.workingColorSpace){if(e=mc(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Bl(o,s,e+1/3),this.g=Bl(o,s,e),this.b=Bl(o,s,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t=bt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=Cu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return nt.workingToColorSpace(Ut.copy(this),e),Math.round(Ze(Ut.r*255,0,255))*65536+Math.round(Ze(Ut.g*255,0,255))*256+Math.round(Ze(Ut.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Ut.copy(this),t);let n=Ut.r,r=Ut.g,s=Ut.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=bt){nt.workingToColorSpace(Ut.copy(this),e);let t=Ut.r,n=Ut.g,r=Ut.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(ho);let n=xs(bi.h,ho.h,t),r=xs(bi.s,ho.s,t),s=xs(bi.l,ho.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ut=new ke;ke.NAMES=Cu;var th=0,ri=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:th++}),this.uuid=$r(),this.name="",this.type="Material",this.blending=ji,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Co,this.blendDst=Eo,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ji&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Co&&(n.blendSrc=this.blendSrc),this.blendDst!==Eo&&(n.blendDst=this.blendDst),this.blendEquation!==Ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Cn=class extends ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=da,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Tt=new D,po=new Le,nh=0,Ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zl,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)po.fromBufferAttribute(this,t),po.applyMatrix3(e),this.setXY(t,po.x,po.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Lr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Lr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Lr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Lr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Lr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),r=Ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),r=Ht(r,this.array),s=Ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zl&&(e.usage=this.usage),e}};var Ts=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Cs=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var yt=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},ih=0,cn=new je,Nl=new Ct,Er=new D,tn=new wt,ds=new wt,It=new D,Kt=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ih++}),this.uuid=$r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gc(e)?Cs:Ts)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new He().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return Nl.lookAt(e),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];tn.setFromBufferAttribute(s),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ds.setFromBufferAttribute(a),this.morphTargetsRelative?(It.addVectors(tn.min,ds.min),tn.expandByPoint(It),It.addVectors(tn.max,ds.max),tn.expandByPoint(It)):(tn.expandByPoint(ds.min),tn.expandByPoint(ds.max))}tn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)It.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(It));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)It.fromBufferAttribute(a,c),l&&(Er.fromBufferAttribute(e,c),It.add(Er)),r=Math.max(r,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new D,l[R]=new D;let c=new D,u=new D,h=new D,f=new Le,d=new Le,x=new Le,S=new D,m=new D;function p(R,w,b){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,b),f.fromBufferAttribute(s,R),d.fromBufferAttribute(s,w),x.fromBufferAttribute(s,b),u.sub(c),h.sub(c),d.sub(f),x.sub(f);let L=1/(d.x*x.y-x.x*d.y);isFinite(L)&&(S.copy(u).multiplyScalar(x.y).addScaledVector(h,-d.y).multiplyScalar(L),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(L),a[R].add(S),a[w].add(S),a[b].add(S),l[R].add(m),l[w].add(m),l[b].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let R=0,w=C.length;R<w;++R){let b=C[R],L=b.start,U=b.count;for(let k=L,G=L+U;k<G;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let E=new D,_=new D,g=new D,v=new D;function y(R){g.fromBufferAttribute(r,R),v.copy(g);let w=a[R];E.copy(w),E.sub(g.multiplyScalar(g.dot(w))).normalize(),_.crossVectors(v,w);let L=_.dot(l[R])<0?-1:1;o.setXYZW(R,E.x,E.y,E.z,L)}for(let R=0,w=C.length;R<w;++R){let b=C[R],L=b.start,U=b.count;for(let k=L,G=L+U;k<G;k+=3)y(e.getX(k+0)),y(e.getX(k+1)),y(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new D,s=new D,o=new D,a=new D,l=new D,c=new D,u=new D,h=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let x=e.getX(f+0),S=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,S),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,x=0;for(let S=0,m=l.length;S<m;S++){a.isInterleavedBufferAttribute?d=l[S]*a.data.stride+a.offset:d=l[S]*u;for(let p=0;p<u;p++)f[x++]=c[d++]}return new Ft(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Af=new je,Zi=new As,mo=new Ei,Tf=new D,go=new D,xo=new D,_o=new D,Ol=new D,yo=new D,Cf=new D,vo=new D,ot=class extends Ct{constructor(e=new Kt,t=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){yo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(Ol.fromBufferAttribute(h,e),o?yo.addScaledVector(Ol,u):yo.addScaledVector(Ol.sub(t),u))}t.add(yo)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(s),Zi.copy(e.ray).recast(e.near),!(mo.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(mo,Tf)===null||Zi.origin.distanceToSquared(Tf)>(e.far-e.near)**2))&&(Af.copy(s).invert(),Zi.copy(e.ray).applyMatrix4(Af),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,S=f.length;x<S;x++){let m=f[x],p=o[m.materialIndex],C=Math.max(m.start,d.start),E=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=C,g=E;_<g;_+=3){let v=a.getX(_),y=a.getX(_+1),R=a.getX(_+2);r=So(this,p,e,n,c,u,h,v,y,R),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,d.start),S=Math.min(a.count,d.start+d.count);for(let m=x,p=S;m<p;m+=3){let C=a.getX(m),E=a.getX(m+1),_=a.getX(m+2);r=So(this,o,e,n,c,u,h,C,E,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,S=f.length;x<S;x++){let m=f[x],p=o[m.materialIndex],C=Math.max(m.start,d.start),E=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=C,g=E;_<g;_+=3){let v=_,y=_+1,R=_+2;r=So(this,p,e,n,c,u,h,v,y,R),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,d.start),S=Math.min(l.count,d.start+d.count);for(let m=x,p=S;m<p;m+=3){let C=m,E=m+1,_=m+2;r=So(this,o,e,n,c,u,h,C,E,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function rh(i,e,t,n,r,s,o,a){let l;if(e.side===Lt?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===ti,a),l===null)return null;vo.copy(a),vo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(vo);return c<t.near||c>t.far?null:{distance:c,point:vo.clone(),object:i}}function So(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,go),i.getVertexPosition(l,xo),i.getVertexPosition(c,_o);let u=rh(i,e,t,n,go,xo,_o,Cf);if(u){let h=new D;Ai.getBarycoord(Cf,go,xo,_o,h),r&&(u.uv=Ai.getInterpolatedAttribute(r,a,l,c,h,new Le)),s&&(u.uv1=Ai.getInterpolatedAttribute(s,a,l,c,h,new Le)),o&&(u.normal=Ai.getInterpolatedAttribute(o,a,l,c,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};Ai.getNormal(go,xo,_o,f.normal),u.face=f,u.barycoord=h}return u}var Bt=class i extends Kt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;x("z","y","x",-1,-1,n,t,e,o,s,0),x("z","y","x",1,-1,n,t,-e,o,s,1),x("x","z","y",1,1,e,n,t,r,o,2),x("x","z","y",1,-1,e,n,-t,r,o,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(h,2));function x(S,m,p,C,E,_,g,v,y,R,w){let b=_/y,L=g/R,U=_/2,k=g/2,G=v/2,$=y+1,J=R+1,ie=0,W=0,se=new D;for(let j=0;j<J;j++){let me=j*L-k;for(let ve=0;ve<$;ve++){let Xe=ve*b-U;se[S]=Xe*C,se[m]=me*E,se[p]=G,c.push(se.x,se.y,se.z),se[S]=0,se[m]=0,se[p]=v>0?1:-1,u.push(se.x,se.y,se.z),h.push(ve/y),h.push(1-j/R),ie+=1}}for(let j=0;j<R;j++)for(let me=0;me<y;me++){let ve=f+me+$*j,Xe=f+me+$*(j+1),oe=f+(me+1)+$*(j+1),I=f+(me+1)+$*j;l.push(ve,Xe,I),l.push(Xe,oe,I),W+=6}a.addGroup(d,W,w),d+=W,f+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function or(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Ot(i){let e={};for(let t=0;t<i.length;t++){let n=or(i[t]);for(let r in n)e[r]=n[r]}return e}function sh(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Eu={clone:or,merge:Ot},oh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ah=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oh,this.fragmentShader=ah,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=sh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},tr=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wi=new D,Ef=new Le,Rf=new Le,Gt=class extends tr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,Ef,Rf),t.subVectors(Rf,Ef)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gs*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Rr=-90,Pr=1,Fo=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Gt(Rr,Pr,e,t);r.layers=this.layers,this.add(r);let s=new Gt(Rr,Pr,e,t);s.layers=this.layers,this.add(s);let o=new Gt(Rr,Pr,e,t);o.layers=this.layers,this.add(o);let a=new Gt(Rr,Pr,e,t);a.layers=this.layers,this.add(a);let l=new Gt(Rr,Pr,e,t);l.layers=this.layers,this.add(l);let c=new Gt(Rr,Pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===An)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Es=class extends Xt{constructor(e=[],t=rr,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Bo=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Es(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Bt(5,5,5),s=new En({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Lt,blending:fi});s.uniforms.tEquirect.value=t;let o=new ot(r,s),a=t.minFilter;return t.minFilter===Li&&(t.minFilter=Tn),new Fo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Wt=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},lh={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,n),p=this._getHandJoint(c,S);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,x=.005;c.inputState.pinching&&f>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lh)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Rn=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var No=class extends Xt{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Jt,u=Jt,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zr=class extends Ft{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ir=new je,Pf=new je,Mo=[],If=new wt,ch=new je,hs=new ot,ps=new Ei,Rs=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,ch)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ir),If.copy(e.boundingBox).applyMatrix4(Ir),this.boundingBox.union(If)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ir),ps.copy(e.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(ps)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ps.copy(this.boundingSphere),ps.applyMatrix4(n),e.ray.intersectsSphere(ps)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ir),Pf.multiplyMatrices(n,Ir),hs.matrixWorld=Pf,hs.raycast(e,Mo);for(let o=0,a=Mo.length;o<a;o++){let l=Mo[o];l.instanceId=s,l.object=this,t.push(l)}Mo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new No(new Float32Array(r*this.count),r,this.count,ya,Ln));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},kl=new D,fh=new D,uh=new He,Nn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=kl.subVectors(n,t).cross(fh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(kl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||uh.getNormalMatrix(e),r=this.coplanarPoint(kl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new Ei,dh=new Le(.5,.5),bo=new D,Ri=class{constructor(e=new Nn,t=new Nn,n=new Nn,r=new Nn,s=new Nn,o=new Nn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=An,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],x=s[8],S=s[9],m=s[10],p=s[11],C=s[12],E=s[13],_=s[14],g=s[15];if(r[0].setComponents(c-o,d-u,p-x,g-C).normalize(),r[1].setComponents(c+o,d+u,p+x,g+C).normalize(),r[2].setComponents(c+a,d+h,p+S,g+E).normalize(),r[3].setComponents(c-a,d-h,p-S,g-E).normalize(),n)r[4].setComponents(l,f,m,_).normalize(),r[5].setComponents(c-l,d-f,p-m,g-_).normalize();else if(r[4].setComponents(c-l,d-f,p-m,g-_).normalize(),t===An)r[5].setComponents(c+l,d+f,p+m,g+_).normalize();else if(t===Ms)r[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);let t=dh.distanceTo(e.center);return Ji.radius=.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(bo.x=r.normal.x>0?e.max.x:e.min.x,bo.y=r.normal.y>0?e.max.y:e.min.y,bo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var si=class extends Xt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ps=class extends Xt{constructor(e,t,n=Di,r,s,o,a=Jt,l=Jt,c,u=Ur,h=1){if(u!==Ur&&u!==qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Is=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var kn=class i extends Kt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],d=[],x=0,S=[],m=n/2,p=0;C(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new yt(h,3)),this.setAttribute("normal",new yt(f,3)),this.setAttribute("uv",new yt(d,2));function C(){let _=new D,g=new D,v=0,y=(t-e)/n;for(let R=0;R<=s;R++){let w=[],b=R/s,L=b*(t-e)+e;for(let U=0;U<=r;U++){let k=U/r,G=k*l+a,$=Math.sin(G),J=Math.cos(G);g.x=L*$,g.y=-b*n+m,g.z=L*J,h.push(g.x,g.y,g.z),_.set($,y,J).normalize(),f.push(_.x,_.y,_.z),d.push(k,1-b),w.push(x++)}S.push(w)}for(let R=0;R<r;R++)for(let w=0;w<s;w++){let b=S[w][R],L=S[w+1][R],U=S[w+1][R+1],k=S[w][R+1];(e>0||w!==0)&&(u.push(b,L,k),v+=3),(t>0||w!==s-1)&&(u.push(L,U,k),v+=3)}c.addGroup(p,v,0),p+=v}function E(_){let g=x,v=new Le,y=new D,R=0,w=_===!0?e:t,b=_===!0?1:-1;for(let U=1;U<=r;U++)h.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),x++;let L=x;for(let U=0;U<=r;U++){let G=U/r*l+a,$=Math.cos(G),J=Math.sin(G);y.x=w*J,y.y=m*b,y.z=w*$,h.push(y.x,y.y,y.z),f.push(0,b,0),v.x=$*.5+.5,v.y=J*.5*b+.5,d.push(v.x,v.y),x++}for(let U=0;U<r;U++){let k=g+U,G=L+U;_===!0?u.push(G,G+1,k):u.push(G+1,G,k),R+=3}c.addGroup(p,R,_===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],f=n[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Le:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,r=[],s=[],o=[],a=new D,l=new je;for(let d=0;d<=e;d++){let x=d/e;r[d]=this.getTangentAt(x,new D)}s[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Ze(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,x))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Ze(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let x=1;x<=e;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],d*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ls=class extends un{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Le){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Oo=class extends Ls{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function _c(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var wo=new D,zl=new _c,Vl=new _c,Hl=new _c,zn=class extends un{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new D){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(wo.subVectors(r[0],r[1]).add(r[0]),c=wo);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(wo.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=wo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(h),d),S=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);S<1e-4&&(S=1),x<1e-4&&(x=S),m<1e-4&&(m=S),zl.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,x,S,m),Vl.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,x,S,m),Hl.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,x,S,m)}else this.curveType==="catmullrom"&&(zl.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Vl.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Hl.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(zl.calc(l),Vl.calc(l),Hl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Lf(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function hh(i,e){let t=1-i;return t*t*e}function ph(i,e){return 2*(1-i)*i*e}function mh(i,e){return i*i*e}function _s(i,e,t,n){return hh(i,e)+ph(i,t)+mh(i,n)}function gh(i,e){let t=1-i;return t*t*t*e}function xh(i,e){let t=1-i;return 3*t*t*i*e}function _h(i,e){return 3*(1-i)*i*i*e}function yh(i,e){return i*i*i*e}function ys(i,e,t,n,r){return gh(i,e)+xh(i,t)+_h(i,n)+yh(i,r)}var ko=class extends un{constructor(e=new Le,t=new Le,n=new Le,r=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Le){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ys(e,r.x,s.x,o.x,a.x),ys(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zo=class extends un{constructor(e=new D,t=new D,n=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new D){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ys(e,r.x,s.x,o.x,a.x),ys(e,r.y,s.y,o.y,a.y),ys(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vo=class extends un{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends un{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends un{constructor(e=new Le,t=new Le,n=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Le){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(_s(e,r.x,s.x,o.x),_s(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ds=class extends un{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(_s(e,r.x,s.x,o.x),_s(e,r.y,s.y,o.y),_s(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wo=class extends un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(Lf(a,l.x,c.x,u.x,h.x),Lf(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Le().fromArray(r))}return this}},vh=Object.freeze({__proto__:null,ArcCurve:Oo,CatmullRomCurve3:zn,CubicBezierCurve:ko,CubicBezierCurve3:zo,EllipseCurve:Ls,LineCurve:Vo,LineCurve3:Ho,QuadraticBezierCurve:Go,QuadraticBezierCurve3:Ds,SplineCurve:Wo});var dn=class i extends Kt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,d=[],x=[],S=[],m=[];for(let p=0;p<u;p++){let C=p*f-o;for(let E=0;E<c;E++){let _=E*h-s;x.push(_,-C,0),S.push(0,0,1),m.push(E/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let C=0;C<a;C++){let E=C+c*p,_=C+c*(p+1),g=C+1+c*(p+1),v=C+1+c*p;d.push(E,_,v),d.push(_,g,v)}this.setIndex(d),this.setAttribute("position",new yt(x,3)),this.setAttribute("normal",new yt(S,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Us=class i extends Kt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new D,f=new D,d=[],x=[],S=[],m=[];for(let p=0;p<=n;p++){let C=[],E=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let g=0;g<=t;g++){let v=g/t;h.x=-e*Math.cos(r+v*s)*Math.sin(o+E*a),h.y=e*Math.cos(o+E*a),h.z=e*Math.sin(r+v*s)*Math.sin(o+E*a),x.push(h.x,h.y,h.z),f.copy(h).normalize(),S.push(f.x,f.y,f.z),m.push(v+_,1-E),C.push(c++)}u.push(C)}for(let p=0;p<n;p++)for(let C=0;C<t;C++){let E=u[p][C+1],_=u[p][C],g=u[p+1][C],v=u[p+1][C+1];(p!==0||o>0)&&d.push(E,_,v),(p!==n-1||l<Math.PI)&&d.push(_,g,v)}this.setIndex(d),this.setAttribute("position",new yt(x,3)),this.setAttribute("normal",new yt(S,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var oi=class i extends Kt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new D,h=new D,f=new D;for(let d=0;d<=n;d++)for(let x=0;x<=r;x++){let S=x/r*s,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(S),h.y=(e+t*Math.cos(m))*Math.sin(S),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(S),u.y=e*Math.sin(S),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(x/r),c.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=r;x++){let S=(r+1)*d+x-1,m=(r+1)*(d-1)+x-1,p=(r+1)*(d-1)+x,C=(r+1)*d+x;o.push(S,m,C),o.push(m,p,C)}this.setIndex(o),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(l,3)),this.setAttribute("uv",new yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ai=class i extends Kt{constructor(e=new Ds(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new Le,u=new D,h=[],f=[],d=[],x=[];S(),this.setIndex(x),this.setAttribute("position",new yt(h,3)),this.setAttribute("normal",new yt(f,3)),this.setAttribute("uv",new yt(d,2));function S(){for(let E=0;E<t;E++)m(E);m(s===!1?t:0),C(),p()}function m(E){u=e.getPointAt(E/t,u);let _=o.normals[E],g=o.binormals[E];for(let v=0;v<=r;v++){let y=v/r*Math.PI*2,R=Math.sin(y),w=-Math.cos(y);l.x=w*_.x+R*g.x,l.y=w*_.y+R*g.y,l.z=w*_.z+R*g.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let E=1;E<=t;E++)for(let _=1;_<=r;_++){let g=(r+1)*(E-1)+(_-1),v=(r+1)*E+(_-1),y=(r+1)*E+_,R=(r+1)*(E-1)+_;x.push(g,v,R),x.push(v,y,R)}}function C(){for(let E=0;E<=t;E++)for(let _=0;_<=r;_++)c.x=E/t,c.y=_/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new vh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Nt=class extends ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ka,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Fs=class extends ri{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ka,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=da,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xo=class extends ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qo=class extends ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ao(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Sh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var nr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$o=class extends nr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xl,endingEnd:Xl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case ql:s=e,a=2*t-n;break;case $l:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ql:o=e,l=2*n-t;break;case $l:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(n-t)/(r-t),S=x*x,m=S*x,p=-f*m+2*f*S-f*x,C=(1+f)*m+(-1.5-2*f)*S+(-.5+f)*x+1,E=(-1-d)*m+(1.5+d)*S+.5*x,_=d*m-d*S;for(let g=0;g!==a;++g)s[g]=p*o[u+g]+C*o[c+g]+E*o[l+g]+_*o[h+g];return s}},Yo=class extends nr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},Zo=class extends nr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},nn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ao(t,this.TimeBufferType),this.values=Ao(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ao(e.times,Array),values:Ao(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $o(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case vs:t=this.InterpolantFactoryMethodDiscrete;break;case Io:t=this.InterpolantFactoryMethodLinear;break;case To:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vs;case this.InterpolantFactoryMethodLinear:return Io;case this.InterpolantFactoryMethodSmooth:return To}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Sh(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===To,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let x=0;x!==n;++x){let S=t[h+x];if(S!==t[f+x]||S!==t[d+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=Io;var Pi=class extends nn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=vs;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends nn{constructor(e,t,n,r){super(e,t,n,r)}};Jo.prototype.ValueTypeName="color";var Ko=class extends nn{constructor(e,t,n,r){super(e,t,n,r)}};Ko.prototype.ValueTypeName="number";var jo=class extends nr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)ii.slerpFlat(s,0,o,c-a,o,c,l);return s}},Bs=class extends nn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new jo(this.times,this.values,this.getValueSize(),e)}};Bs.prototype.ValueTypeName="quaternion";Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends nn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=vs;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends nn{constructor(e,t,n,r){super(e,t,n,r)}};Qo.prototype.ValueTypeName="vector";var ea=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],x=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ru=new ea,ta=class{constructor(e){this.manager=e!==void 0?e:Ru,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ta.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vr=class extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},li=class extends Vr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Gl=new je,Df=new D,Uf=new D,na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ri,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Df.setFromMatrixPosition(e.matrixWorld),t.position.copy(Df),Uf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uf),t.updateMatrixWorld(),Gl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ff=new je,ms=new D,Wl=new D,Jl=class extends na{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Le(4,2),this._viewportCount=6,this._viewports=[new st(2,1,1,1),new st(0,1,1,1),new st(3,1,1,1),new st(1,1,1,1),new st(3,0,1,1),new st(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ms.setFromMatrixPosition(e.matrixWorld),n.position.copy(ms),Wl.copy(n.position),Wl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Wl),n.updateMatrixWorld(),r.makeTranslation(-ms.x,-ms.y,-ms.z),Ff.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ff,n.coordinateSystem,n.reversedDepth)}},Ns=class extends Vr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Jl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Pn=class extends tr{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kl=class extends na{constructor(){super(new Pn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ci=class extends Vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new Kl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ia=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var yc="\\[\\]\\.:\\/",Mh=new RegExp("["+yc+"]","g"),vc="[^"+yc+"]",bh="[^"+yc.replace("\\.","")+"]",wh=/((?:WC+[\/:])*)/.source.replace("WC",vc),Ah=/(WCOD+)?/.source.replace("WCOD",bh),Th=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vc),Ch=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vc),Eh=new RegExp("^"+wh+Ah+Th+Ch+"$"),Rh=["material","materials","bones","map"],jl=class{constructor(e,t,n){let r=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mh,"")}static parseTrackName(e){let t=Eh.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Rh.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=jl;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bx=new Float32Array(1);var Bf=new je,ir=class{constructor(e,t,n=0,r=1/0){this.ray=new As(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bf),this}intersectObject(e,t=!0,n=[]){return Ql(e,this,n,t),n.sort(Nf),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Ql(e[r],this,n,t);return n.sort(Nf),n}};function Nf(i,e){return i.distance-e.distance}function Ql(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Ql(s[o],e,t,!0)}}var Of=new Le,Hr=class{constructor(e=new Le(1/0,1/0),t=new Le(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Of.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Of).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};function Sc(i,e,t,n){let r=Ph(n);switch(t){case fc:return i*e;case ya:return i*e/r.components*r.byteLength;case va:return i*e/r.components*r.byteLength;case dc:return i*e*2/r.components*r.byteLength;case Sa:return i*e*2/r.components*r.byteLength;case uc:return i*e*3/r.components*r.byteLength;case pn:return i*e*4/r.components*r.byteLength;case Ma:return i*e*4/r.components*r.byteLength;case zs:case Vs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hs:case Gs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wa:case Ta:return Math.max(i,16)*Math.max(e,8)/4;case ba:case Aa:return Math.max(i,8)*Math.max(e,8)/2;case Ca:case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ia:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case La:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Da:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ua:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Na:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case za:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Va:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ha:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ga:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wa:case Xa:case qa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $a:case Ya:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Za:case Ja:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ph(i){switch(i){case In:case oc:return{byteLength:1,components:1};case Gr:case ac:case Wr:return{byteLength:2,components:1};case xa:case _a:return{byteLength:2,components:4};case Di:case ga:case Ln:return{byteLength:4,components:1};case lc:case cc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Qu(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Nh(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<h.length;d++){let x=h[f],S=h[d];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++f,h[f]=S)}h.length=f+1;for(let d=0,x=h.length;d<x;d++){let S=h[d];i.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Oh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kh=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,zh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Xh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qh=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,$h=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jh=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Kh=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,jh=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Qh=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ap=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,lp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,cp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_p=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ap=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Pp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Up=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Bp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Np=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Op=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,$p=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,om=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Mm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,bm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Im=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Lm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Om=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Wm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Xm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,qm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Km=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,jm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,e0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,n0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,r0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,s0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,o0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,l0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,c0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,u0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,d0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,h0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,p0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,m0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,g0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$e={alphahash_fragment:Oh,alphahash_pars_fragment:kh,alphamap_fragment:zh,alphamap_pars_fragment:Vh,alphatest_fragment:Hh,alphatest_pars_fragment:Gh,aomap_fragment:Wh,aomap_pars_fragment:Xh,batching_pars_vertex:qh,batching_vertex:$h,begin_vertex:Yh,beginnormal_vertex:Zh,bsdfs:Jh,iridescence_fragment:Kh,bumpmap_pars_fragment:jh,clipping_planes_fragment:Qh,clipping_planes_pars_fragment:ep,clipping_planes_pars_vertex:tp,clipping_planes_vertex:np,color_fragment:ip,color_pars_fragment:rp,color_pars_vertex:sp,color_vertex:op,common:ap,cube_uv_reflection_fragment:lp,defaultnormal_vertex:cp,displacementmap_pars_vertex:fp,displacementmap_vertex:up,emissivemap_fragment:dp,emissivemap_pars_fragment:hp,colorspace_fragment:pp,colorspace_pars_fragment:mp,envmap_fragment:gp,envmap_common_pars_fragment:xp,envmap_pars_fragment:_p,envmap_pars_vertex:yp,envmap_physical_pars_fragment:Pp,envmap_vertex:vp,fog_vertex:Sp,fog_pars_vertex:Mp,fog_fragment:bp,fog_pars_fragment:wp,gradientmap_pars_fragment:Ap,lightmap_pars_fragment:Tp,lights_lambert_fragment:Cp,lights_lambert_pars_fragment:Ep,lights_pars_begin:Rp,lights_toon_fragment:Ip,lights_toon_pars_fragment:Lp,lights_phong_fragment:Dp,lights_phong_pars_fragment:Up,lights_physical_fragment:Fp,lights_physical_pars_fragment:Bp,lights_fragment_begin:Np,lights_fragment_maps:Op,lights_fragment_end:kp,logdepthbuf_fragment:zp,logdepthbuf_pars_fragment:Vp,logdepthbuf_pars_vertex:Hp,logdepthbuf_vertex:Gp,map_fragment:Wp,map_pars_fragment:Xp,map_particle_fragment:qp,map_particle_pars_fragment:$p,metalnessmap_fragment:Yp,metalnessmap_pars_fragment:Zp,morphinstance_vertex:Jp,morphcolor_vertex:Kp,morphnormal_vertex:jp,morphtarget_pars_vertex:Qp,morphtarget_vertex:em,normal_fragment_begin:tm,normal_fragment_maps:nm,normal_pars_fragment:im,normal_pars_vertex:rm,normal_vertex:sm,normalmap_pars_fragment:om,clearcoat_normal_fragment_begin:am,clearcoat_normal_fragment_maps:lm,clearcoat_pars_fragment:cm,iridescence_pars_fragment:fm,opaque_fragment:um,packing:dm,premultiplied_alpha_fragment:hm,project_vertex:pm,dithering_fragment:mm,dithering_pars_fragment:gm,roughnessmap_fragment:xm,roughnessmap_pars_fragment:_m,shadowmap_pars_fragment:ym,shadowmap_pars_vertex:vm,shadowmap_vertex:Sm,shadowmask_pars_fragment:Mm,skinbase_vertex:bm,skinning_pars_vertex:wm,skinning_vertex:Am,skinnormal_vertex:Tm,specularmap_fragment:Cm,specularmap_pars_fragment:Em,tonemapping_fragment:Rm,tonemapping_pars_fragment:Pm,transmission_fragment:Im,transmission_pars_fragment:Lm,uv_pars_fragment:Dm,uv_pars_vertex:Um,uv_vertex:Fm,worldpos_vertex:Bm,background_vert:Nm,background_frag:Om,backgroundCube_vert:km,backgroundCube_frag:zm,cube_vert:Vm,cube_frag:Hm,depth_vert:Gm,depth_frag:Wm,distanceRGBA_vert:Xm,distanceRGBA_frag:qm,equirect_vert:$m,equirect_frag:Ym,linedashed_vert:Zm,linedashed_frag:Jm,meshbasic_vert:Km,meshbasic_frag:jm,meshlambert_vert:Qm,meshlambert_frag:e0,meshmatcap_vert:t0,meshmatcap_frag:n0,meshnormal_vert:i0,meshnormal_frag:r0,meshphong_vert:s0,meshphong_frag:o0,meshphysical_vert:a0,meshphysical_frag:l0,meshtoon_vert:c0,meshtoon_frag:f0,points_vert:u0,points_frag:d0,shadow_vert:h0,shadow_frag:p0,sprite_vert:m0,sprite_frag:g0},ye={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Hn={basic:{uniforms:Ot([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Ot([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ke(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Ot([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Ot([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Ot([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new ke(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Ot([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Ot([ye.points,ye.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Ot([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Ot([ye.common,ye.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Ot([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Ot([ye.sprite,ye.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Ot([ye.common,ye.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Ot([ye.lights,ye.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Hn.physical={uniforms:Ot([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var ja={r:0,b:0,g:0},ar=new fn,x0=new je;function _0(i,e,t,n,r,s,o){let a=new ke(0),l=s===!0?0:1,c,u,h=null,f=0,d=null;function x(E){let _=E.isScene===!0?E.background:null;return _&&_.isTexture&&(_=(E.backgroundBlurriness>0?t:e).get(_)),_}function S(E){let _=!1,g=x(E);g===null?p(a,l):g&&g.isColor&&(p(g,1),_=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,_){let g=x(_);g&&(g.isCubeTexture||g.mapping===Os)?(u===void 0&&(u=new ot(new Bt(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:or(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(v,y,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ar.copy(_.backgroundRotation),ar.x*=-1,ar.y*=-1,ar.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),u.material.uniforms.envMap.value=g,u.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(x0.makeRotationFromEuler(ar)),u.material.toneMapped=nt.getTransfer(g.colorSpace)!==ft,(h!==g||f!==g.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=g,f=g.version,d=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new ot(new dn(2,2),new En({name:"BackgroundMaterial",uniforms:or(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=nt.getTransfer(g.colorSpace)!==ft,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,_){E.getRGB(ja,xc(i)),n.buffers.color.setClear(ja.r,ja.g,ja.b,_,o)}function C(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,_=1){a.set(E),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(a,l)},render:S,addToRenderList:m,dispose:C}}function y0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(b,L,U,k,G){let $=!1,J=h(k,U,L);s!==J&&(s=J,c(s.object)),$=d(b,k,U,G),$&&x(b,k,U,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,_(b,L,U,k),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,L,U){let k=U.wireframe===!0,G=n[b.id];G===void 0&&(G={},n[b.id]=G);let $=G[L.id];$===void 0&&($={},G[L.id]=$);let J=$[k];return J===void 0&&(J=f(l()),$[k]=J),J}function f(b){let L=[],U=[],k=[];for(let G=0;G<t;G++)L[G]=0,U[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:k,object:b,attributes:{},index:null}}function d(b,L,U,k){let G=s.attributes,$=L.attributes,J=0,ie=U.getAttributes();for(let W in ie)if(ie[W].location>=0){let j=G[W],me=$[W];if(me===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(me=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(me=b.instanceColor)),j===void 0||j.attribute!==me||me&&j.data!==me.data)return!0;J++}return s.attributesNum!==J||s.index!==k}function x(b,L,U,k){let G={},$=L.attributes,J=0,ie=U.getAttributes();for(let W in ie)if(ie[W].location>=0){let j=$[W];j===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(j=b.instanceColor));let me={};me.attribute=j,j&&j.data&&(me.data=j.data),G[W]=me,J++}s.attributes=G,s.attributesNum=J,s.index=k}function S(){let b=s.newAttributes;for(let L=0,U=b.length;L<U;L++)b[L]=0}function m(b){p(b,0)}function p(b,L){let U=s.newAttributes,k=s.enabledAttributes,G=s.attributeDivisors;U[b]=1,k[b]===0&&(i.enableVertexAttribArray(b),k[b]=1),G[b]!==L&&(i.vertexAttribDivisor(b,L),G[b]=L)}function C(){let b=s.newAttributes,L=s.enabledAttributes;for(let U=0,k=L.length;U<k;U++)L[U]!==b[U]&&(i.disableVertexAttribArray(U),L[U]=0)}function E(b,L,U,k,G,$,J){J===!0?i.vertexAttribIPointer(b,L,U,G,$):i.vertexAttribPointer(b,L,U,k,G,$)}function _(b,L,U,k){S();let G=k.attributes,$=U.getAttributes(),J=L.defaultAttributeValues;for(let ie in $){let W=$[ie];if(W.location>=0){let se=G[ie];if(se===void 0&&(ie==="instanceMatrix"&&b.instanceMatrix&&(se=b.instanceMatrix),ie==="instanceColor"&&b.instanceColor&&(se=b.instanceColor)),se!==void 0){let j=se.normalized,me=se.itemSize,ve=e.get(se);if(ve===void 0)continue;let Xe=ve.buffer,oe=ve.type,I=ve.bytesPerElement,F=oe===i.INT||oe===i.UNSIGNED_INT||se.gpuType===ga;if(se.isInterleavedBufferAttribute){let z=se.data,B=z.stride,Q=se.offset;if(z.isInstancedInterleavedBuffer){for(let q=0;q<W.locationSize;q++)p(W.location+q,z.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let q=0;q<W.locationSize;q++)m(W.location+q);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let q=0;q<W.locationSize;q++)E(W.location+q,me/W.locationSize,oe,j,B*I,(Q+me/W.locationSize*q)*I,F)}else{if(se.isInstancedBufferAttribute){for(let z=0;z<W.locationSize;z++)p(W.location+z,se.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let z=0;z<W.locationSize;z++)m(W.location+z);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let z=0;z<W.locationSize;z++)E(W.location+z,me/W.locationSize,oe,j,me*I,me/W.locationSize*z*I,F)}}else if(J!==void 0){let j=J[ie];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(W.location,j);break;case 3:i.vertexAttrib3fv(W.location,j);break;case 4:i.vertexAttrib4fv(W.location,j);break;default:i.vertexAttrib1fv(W.location,j)}}}}C()}function g(){R();for(let b in n){let L=n[b];for(let U in L){let k=L[U];for(let G in k)u(k[G].object),delete k[G];delete L[U]}delete n[b]}}function v(b){if(n[b.id]===void 0)return;let L=n[b.id];for(let U in L){let k=L[U];for(let G in k)u(k[G].object),delete k[G];delete L[U]}delete n[b.id]}function y(b){for(let L in n){let U=n[L];if(U[b.id]===void 0)continue;let k=U[b.id];for(let G in k)u(k[G].object),delete k[G];delete U[b.id]}}function R(){w(),o=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:g,releaseStatesOfGeometry:v,releaseStatesOfProgram:y,initAttributes:S,enableAttribute:m,disableUnusedAttributes:C}}function v0(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let x=0;x<h;x++)d+=u[x];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)o(c[x],u[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let x=0;for(let S=0;S<h;S++)x+=u[S]*f[S];t.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function S0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(y){return!(y!==pn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let R=y===Wr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==In&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==Ln&&!R)}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),g=x>0,v=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:C,maxVaryings:E,maxFragmentUniforms:_,vertexTextures:g,maxSamples:v}}function M0(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Nn,a=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let x=h.clippingPlanes,S=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||x===null||x.length===0||s&&!m)s?u(null):c();else{let C=s?0:n,E=C*4,_=p.clippingState||null;l.value=_,_=u(x,f,E,d);for(let g=0;g!==E;++g)_[g]=t[g];p.clippingState=_,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=C}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,x){let S=h!==null?h.length:0,m=null;if(S!==0){if(m=l.value,x!==!0||m===null){let p=d+S*4,C=f.matrixWorldInverse;a.getNormalMatrix(C),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,_=d;E!==S;++E,_+=4)o.copy(h[E]).applyMatrix4(C,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}function b0(i){let e=new WeakMap;function t(o,a){return a===ha?o.mapping=rr:a===pa&&(o.mapping=sr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ha||a===pa)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Bo(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Zr=4,Pu=[.125,.215,.35,.446,.526,.582],fr=20,Mc=new Pn,Iu=new ke,bc=null,wc=0,Ac=0,Tc=!1,cr=(1+Math.sqrt(5))/2,Yr=1/cr,Lu=[new D(-cr,Yr,0),new D(cr,Yr,0),new D(-Yr,0,cr),new D(Yr,0,cr),new D(0,cr,-Yr),new D(0,cr,Yr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],w0=new D,Kr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=w0}=s;bc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),Tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bc,wc,Ac),this._renderer.xr.enabled=Tc,e.scissorTest=!1,Qa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rr||e.mapping===sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),Tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:Wr,format:pn,colorSpace:er,depthBuffer:!1},r=Du(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Du(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=A0(s)),this._blurMaterial=T0(s,e,t)}return r}_compileMaterial(e){let t=new ot(this._lodPlanes[0],e);this._renderer.compile(t,Mc)}_sceneToCubeUV(e,t,n,r,s){let l=new Gt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Iu),h.toneMapping=ui,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let S=new Cn({name:"PMREM.Background",side:Lt,depthWrite:!1,depthTest:!1}),m=new ot(new Bt,S),p=!1,C=e.background;C?C.isColor&&(S.color.copy(C),e.background=null,p=!0):(S.color.copy(Iu),p=!0);for(let E=0;E<6;E++){let _=E%3;_===0?(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[E],s.y,s.z)):_===1?(l.up.set(0,0,c[E]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[E],s.z)):(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[E]));let g=this._cubeSize;Qa(r,_*g,E>2?g:0,g,g),h.setRenderTarget(r),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=C}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===rr||e.mapping===sr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uu());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ot(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Qa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Mc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Lu[(r-s-1)%Lu.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ot(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*fr-1),S=s/x,m=isFinite(s)?1+Math.floor(u*S):fr;m>fr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fr}`);let p=[],C=0;for(let y=0;y<fr;++y){let R=y/S,w=Math.exp(-R*R/2);p.push(w),y===0?C+=w:y<m&&(C+=2*w)}for(let y=0;y<p.length;y++)p[y]=p[y]/C;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:E}=this;f.dTheta.value=x,f.mipInt.value=E-n;let _=this._sizeLods[r],g=3*_*(r>E-Zr?r-E+Zr:0),v=4*(this._cubeSize-_);Qa(t,g,v,3*_,2*_),l.setRenderTarget(t),l.render(h,Mc)}};function A0(i){let e=[],t=[],n=[],r=i,s=i-Zr+1+Pu.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-Zr?l=Pu[o-i+Zr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,x=6,S=3,m=2,p=1,C=new Float32Array(S*x*d),E=new Float32Array(m*x*d),_=new Float32Array(p*x*d);for(let v=0;v<d;v++){let y=v%3*2/3-1,R=v>2?0:-1,w=[y,R,0,y+2/3,R,0,y+2/3,R+1,0,y,R,0,y+2/3,R+1,0,y,R+1,0];C.set(w,S*x*v),E.set(f,m*x*v);let b=[v,v,v,v,v,v];_.set(b,p*x*v)}let g=new Kt;g.setAttribute("position",new Ft(C,S)),g.setAttribute("uv",new Ft(E,m)),g.setAttribute("faceIndex",new Ft(_,p)),e.push(g),r>Zr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Du(i,e,t){let n=new On(i,e,t);return n.texture.mapping=Os,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qa(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function T0(i,e,t){let n=new Float32Array(fr),r=new D(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:fr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Uu(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Fu(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Bc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function C0(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ha||l===pa,u=l===rr||l===sr;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Kr(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new Kr(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function E0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Br("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function R0(i,e,t,n){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,x=h.attributes.position,S=0;if(d!==null){let C=d.array;S=d.version;for(let E=0,_=C.length;E<_;E+=3){let g=C[E+0],v=C[E+1],y=C[E+2];f.push(g,v,v,y,y,g)}}else if(x!==void 0){let C=x.array;S=x.version;for(let E=0,_=C.length/3-1;E<_;E+=3){let g=E+0,v=E+1,y=E+2;f.push(g,v,v,y,y,g)}}else return;let m=new(gc(f)?Cs:Ts)(f,1);m.version=S;let p=s.get(h);p&&e.remove(p),s.set(h,m)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function P0(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function c(f,d,x){x!==0&&(i.drawElementsInstanced(n,d,s,f*o,x),t.update(d,n,x))}function u(f,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,x);let m=0;for(let p=0;p<x;p++)m+=d[p];t.update(m,n,1)}function h(f,d,x,S){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],S[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,S,0,x);let p=0;for(let C=0;C<x;C++)p+=d[C]*S[C];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function I0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function L0(i,e,t){let n=new WeakMap,r=new st;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let w=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],E=0;d===!0&&(E=1),x===!0&&(E=2),S===!0&&(E=3);let _=a.attributes.position.count*E,g=1;_>e.maxTextureSize&&(g=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let v=new Float32Array(_*g*4*h),y=new ws(v,_,g,h);y.type=Ln,y.needsUpdate=!0;let R=E*4;for(let b=0;b<h;b++){let L=m[b],U=p[b],k=C[b],G=_*g*4*b;for(let $=0;$<L.count;$++){let J=$*R;d===!0&&(r.fromBufferAttribute(L,$),v[G+J+0]=r.x,v[G+J+1]=r.y,v[G+J+2]=r.z,v[G+J+3]=0),x===!0&&(r.fromBufferAttribute(U,$),v[G+J+4]=r.x,v[G+J+5]=r.y,v[G+J+6]=r.z,v[G+J+7]=0),S===!0&&(r.fromBufferAttribute(k,$),v[G+J+8]=r.x,v[G+J+9]=r.y,v[G+J+10]=r.z,v[G+J+11]=k.itemSize===4?r.w:1)}}f={count:h,texture:y,size:new Le(_,g)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let S=0;S<c.length;S++)d+=c[S];let x=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function D0(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var ed=new Xt,Bu=new Ps(1,1),td=new ws,nd=new Uo,id=new Es,Nu=[],Ou=[],ku=new Float32Array(16),zu=new Float32Array(9),Vu=new Float32Array(4);function jr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Nu[r];if(s===void 0&&(s=new Float32Array(r),Nu[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Et(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Rt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function tl(i,e){let t=Ou[e];t===void 0&&(t=new Int32Array(e),Ou[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function U0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function F0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2fv(this.addr,e),Rt(t,e)}}function B0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;i.uniform3fv(this.addr,e),Rt(t,e)}}function N0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4fv(this.addr,e),Rt(t,e)}}function O0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(Et(t,n))return;Vu.set(n),i.uniformMatrix2fv(this.addr,!1,Vu),Rt(t,n)}}function k0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(Et(t,n))return;zu.set(n),i.uniformMatrix3fv(this.addr,!1,zu),Rt(t,n)}}function z0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(Et(t,n))return;ku.set(n),i.uniformMatrix4fv(this.addr,!1,ku),Rt(t,n)}}function V0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function H0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2iv(this.addr,e),Rt(t,e)}}function G0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3iv(this.addr,e),Rt(t,e)}}function W0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4iv(this.addr,e),Rt(t,e)}}function X0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2uiv(this.addr,e),Rt(t,e)}}function $0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3uiv(this.addr,e),Rt(t,e)}}function Y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4uiv(this.addr,e),Rt(t,e)}}function Z0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Bu.compareFunction=hc,s=Bu):s=ed,t.setTexture2D(e||s,r)}function J0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||nd,r)}function K0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||id,r)}function j0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||td,r)}function Q0(i){switch(i){case 5126:return U0;case 35664:return F0;case 35665:return B0;case 35666:return N0;case 35674:return O0;case 35675:return k0;case 35676:return z0;case 5124:case 35670:return V0;case 35667:case 35671:return H0;case 35668:case 35672:return G0;case 35669:case 35673:return W0;case 5125:return X0;case 36294:return q0;case 36295:return $0;case 36296:return Y0;case 35678:case 36198:case 36298:case 36306:case 35682:return Z0;case 35679:case 36299:case 36307:return J0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return j0}}function eg(i,e){i.uniform1fv(this.addr,e)}function tg(i,e){let t=jr(e,this.size,2);i.uniform2fv(this.addr,t)}function ng(i,e){let t=jr(e,this.size,3);i.uniform3fv(this.addr,t)}function ig(i,e){let t=jr(e,this.size,4);i.uniform4fv(this.addr,t)}function rg(i,e){let t=jr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sg(i,e){let t=jr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function og(i,e){let t=jr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ag(i,e){i.uniform1iv(this.addr,e)}function lg(i,e){i.uniform2iv(this.addr,e)}function cg(i,e){i.uniform3iv(this.addr,e)}function fg(i,e){i.uniform4iv(this.addr,e)}function ug(i,e){i.uniform1uiv(this.addr,e)}function dg(i,e){i.uniform2uiv(this.addr,e)}function hg(i,e){i.uniform3uiv(this.addr,e)}function pg(i,e){i.uniform4uiv(this.addr,e)}function mg(i,e,t){let n=this.cache,r=e.length,s=tl(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),Rt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||ed,s[o])}function gg(i,e,t){let n=this.cache,r=e.length,s=tl(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),Rt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||nd,s[o])}function xg(i,e,t){let n=this.cache,r=e.length,s=tl(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),Rt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||id,s[o])}function _g(i,e,t){let n=this.cache,r=e.length,s=tl(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),Rt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||td,s[o])}function yg(i){switch(i){case 5126:return eg;case 35664:return tg;case 35665:return ng;case 35666:return ig;case 35674:return rg;case 35675:return sg;case 35676:return og;case 5124:case 35670:return ag;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return fg;case 5125:return ug;case 36294:return dg;case 36295:return hg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return _g}}var Ec=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Q0(t.type)}},Rc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yg(t.type)}},Pc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Cc=/(\w+)(\])?(\[|\.)?/g;function Hu(i,e){i.seq.push(e),i.map[e.id]=e}function vg(i,e,t){let n=i.name,r=n.length;for(Cc.lastIndex=0;;){let s=Cc.exec(n),o=Cc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Hu(t,c===void 0?new Ec(a,i,e):new Rc(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Pc(a),Hu(t,h)),t=h}}}var Jr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);vg(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Gu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Sg=37297,Mg=0;function bg(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Wu=new He;function wg(i){nt._getMatrix(Wu,nt.workingColorSpace,i);let e=`mat3( ${Wu.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case Ss:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+bg(i.getShaderSource(e),a)}else return s}function Ag(i,e){let t=wg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Tg(i,e){let t;switch(e){case au:t="Linear";break;case lu:t="Reinhard";break;case cu:t="Cineon";break;case fu:t="ACESFilmic";break;case du:t="AgX";break;case hu:t="Neutral";break;case uu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var el=new D;function Cg(){nt.getLuminanceCoefficients(el);let i=el.x.toFixed(4),e=el.y.toFixed(4),t=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Eg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)}function Rg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Pg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ws(i){return i!==""}function qu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $u(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ic(i){return i.replace(Ig,Dg)}var Lg=new Map;function Dg(i,e){let t=$e[e];if(t===void 0){let n=Lg.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ic(t)}var Ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yu(i){return i.replace(Ug,Fg)}function Fg(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Zu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Bg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===tc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ra?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(e="SHADOWMAP_TYPE_VSM"),e}function Ng(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case rr:case sr:e="ENVMAP_TYPE_CUBE";break;case Os:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Og(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===sr&&(e="ENVMAP_MODE_REFRACTION"),e}function kg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case da:e="ENVMAP_BLENDING_MULTIPLY";break;case su:e="ENVMAP_BLENDING_MIX";break;case ou:e="ENVMAP_BLENDING_ADD";break}return e}function zg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Vg(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Bg(t),c=Ng(t),u=Og(t),h=kg(t),f=zg(t),d=Eg(t),x=Rg(s),S=r.createProgram(),m,p,C=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ws).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ws).join(`
`),p.length>0&&(p+=`
`)):(m=[Zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),p=[Zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?$e.tonemapping_pars_fragment:"",t.toneMapping!==ui?Tg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Ag("linearToOutputTexel",t.outputColorSpace),Cg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ws).join(`
`)),o=Ic(o),o=qu(o,t),o=$u(o,t),a=Ic(a),a=qu(a,t),a=$u(a,t),o=Yu(o),a=Yu(a),t.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=C+m+o,_=C+p+a,g=Gu(r,r.VERTEX_SHADER,E),v=Gu(r,r.FRAGMENT_SHADER,_);r.attachShader(S,g),r.attachShader(S,v),t.index0AttributeName!==void 0?r.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function y(L){if(i.debug.checkShaderErrors){let U=r.getProgramInfoLog(S)||"",k=r.getShaderInfoLog(g)||"",G=r.getShaderInfoLog(v)||"",$=U.trim(),J=k.trim(),ie=G.trim(),W=!0,se=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,S,g,v);else{let j=Xu(r,g,"vertex"),me=Xu(r,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+$+`
`+j+`
`+me)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(J===""||ie==="")&&(se=!1);se&&(L.diagnostics={runnable:W,programLog:$,vertexShader:{log:J,prefix:m},fragmentShader:{log:ie,prefix:p}})}r.deleteShader(g),r.deleteShader(v),R=new Jr(r,S),w=Pg(r,S)}let R;this.getUniforms=function(){return R===void 0&&y(this),R};let w;this.getAttributes=function(){return w===void 0&&y(this),w};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(S,Sg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mg++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=g,this.fragmentShader=v,this}var Hg=0,Lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Dc(e),t.set(e,n)),n}},Dc=class{constructor(e){this.id=Hg++,this.code=e,this.usedTimes=0}};function Gg(i,e,t,n,r,s,o){let a=new Or,l=new Lc,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,b,L,U,k){let G=U.fog,$=k.geometry,J=w.isMeshStandardMaterial?U.environment:null,ie=(w.isMeshStandardMaterial?t:e).get(w.envMap||J),W=ie&&ie.mapping===Os?ie.image.height:null,se=x[w.type];w.precision!==null&&(d=r.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let j=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,me=j!==void 0?j.length:0,ve=0;$.morphAttributes.position!==void 0&&(ve=1),$.morphAttributes.normal!==void 0&&(ve=2),$.morphAttributes.color!==void 0&&(ve=3);let Xe,oe,I,F;if(se){let lt=Hn[se];Xe=lt.vertexShader,oe=lt.fragmentShader}else Xe=w.vertexShader,oe=w.fragmentShader,l.update(w),I=l.getVertexShaderID(w),F=l.getFragmentShaderID(w);let z=i.getRenderTarget(),B=i.state.buffers.depth.getReversed(),Q=k.isInstancedMesh===!0,q=k.isBatchedMesh===!0,ee=!!w.map,fe=!!w.matcap,P=!!ie,ue=!!w.aoMap,ae=!!w.lightMap,le=!!w.bumpMap,ge=!!w.normalMap,ze=!!w.displacementMap,ne=!!w.emissiveMap,we=!!w.metalnessMap,et=!!w.roughnessMap,Ae=w.anisotropy>0,A=w.clearcoat>0,M=w.dispersion>0,N=w.iridescence>0,X=w.sheen>0,te=w.transmission>0,K=Ae&&!!w.anisotropyMap,Ee=A&&!!w.clearcoatMap,de=A&&!!w.clearcoatNormalMap,Re=A&&!!w.clearcoatRoughnessMap,Te=N&&!!w.iridescenceMap,ce=N&&!!w.iridescenceThicknessMap,be=X&&!!w.sheenColorMap,Oe=X&&!!w.sheenRoughnessMap,Ue=!!w.specularMap,Se=!!w.specularColorMap,qe=!!w.specularIntensityMap,O=te&&!!w.transmissionMap,xe=te&&!!w.thicknessMap,_e=!!w.gradientMap,Pe=!!w.alphaMap,he=w.alphaTest>0,re=!!w.alphaHash,De=!!w.extensions,We=ui;w.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(We=i.toneMapping);let pt={shaderID:se,shaderType:w.type,shaderName:w.name,vertexShader:Xe,fragmentShader:oe,defines:w.defines,customVertexShaderID:I,customFragmentShaderID:F,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:q,batchingColor:q&&k._colorsTexture!==null,instancing:Q,instancingColor:Q&&k.instanceColor!==null,instancingMorph:Q&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:z===null?i.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:er,alphaToCoverage:!!w.alphaToCoverage,map:ee,matcap:fe,envMap:P,envMapMode:P&&ie.mapping,envMapCubeUVHeight:W,aoMap:ue,lightMap:ae,bumpMap:le,normalMap:ge,displacementMap:f&&ze,emissiveMap:ne,normalMapObjectSpace:ge&&w.normalMapType===xu,normalMapTangentSpace:ge&&w.normalMapType===Ka,metalnessMap:we,roughnessMap:et,anisotropy:Ae,anisotropyMap:K,clearcoat:A,clearcoatMap:Ee,clearcoatNormalMap:de,clearcoatRoughnessMap:Re,dispersion:M,iridescence:N,iridescenceMap:Te,iridescenceThicknessMap:ce,sheen:X,sheenColorMap:be,sheenRoughnessMap:Oe,specularMap:Ue,specularColorMap:Se,specularIntensityMap:qe,transmission:te,transmissionMap:O,thicknessMap:xe,gradientMap:_e,opaque:w.transparent===!1&&w.blending===ji&&w.alphaToCoverage===!1,alphaMap:Pe,alphaTest:he,alphaHash:re,combine:w.combine,mapUv:ee&&S(w.map.channel),aoMapUv:ue&&S(w.aoMap.channel),lightMapUv:ae&&S(w.lightMap.channel),bumpMapUv:le&&S(w.bumpMap.channel),normalMapUv:ge&&S(w.normalMap.channel),displacementMapUv:ze&&S(w.displacementMap.channel),emissiveMapUv:ne&&S(w.emissiveMap.channel),metalnessMapUv:we&&S(w.metalnessMap.channel),roughnessMapUv:et&&S(w.roughnessMap.channel),anisotropyMapUv:K&&S(w.anisotropyMap.channel),clearcoatMapUv:Ee&&S(w.clearcoatMap.channel),clearcoatNormalMapUv:de&&S(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&S(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&S(w.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&S(w.iridescenceThicknessMap.channel),sheenColorMapUv:be&&S(w.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&S(w.sheenRoughnessMap.channel),specularMapUv:Ue&&S(w.specularMap.channel),specularColorMapUv:Se&&S(w.specularColorMap.channel),specularIntensityMapUv:qe&&S(w.specularIntensityMap.channel),transmissionMapUv:O&&S(w.transmissionMap.channel),thicknessMapUv:xe&&S(w.thicknessMap.channel),alphaMapUv:Pe&&S(w.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(ge||Ae),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!$.attributes.uv&&(ee||Pe),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:B,skinning:k.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:ve,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:ee&&w.map.isVideoTexture===!0&&nt.getTransfer(w.map.colorSpace)===ft,decodeVideoTextureEmissive:ne&&w.emissiveMap.isVideoTexture===!0&&nt.getTransfer(w.emissiveMap.colorSpace)===ft,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===hn,flipSided:w.side===Lt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:De&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&w.extensions.multiDraw===!0||q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt}function p(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let L in w.defines)b.push(L),b.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(C(b,w),E(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function C(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function E(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let b=x[w.type],L;if(b){let U=Hn[b];L=Eu.clone(U.uniforms)}else L=w.uniforms;return L}function g(w,b){let L;for(let U=0,k=u.length;U<k;U++){let G=u[U];if(G.cacheKey===b){L=G,++L.usedTimes;break}}return L===void 0&&(L=new Vg(i,b,w,s),u.push(L)),L}function v(w){if(--w.usedTimes===0){let b=u.indexOf(w);u[b]=u[u.length-1],u.pop(),w.destroy()}}function y(w){l.remove(w)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:g,releaseProgram:v,releaseShaderCache:y,programs:u,dispose:R}}function Wg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Xg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ju(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ku(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,d,x,S,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:x,renderOrder:h.renderOrder,z:S,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=x,p.renderOrder=h.renderOrder,p.z=S,p.group=m),e++,p}function a(h,f,d,x,S,m){let p=o(h,f,d,x,S,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function l(h,f,d,x,S,m){let p=o(h,f,d,x,S,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||Xg),n.length>1&&n.sort(f||Ju),r.length>1&&r.sort(f||Ju)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function qg(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Ku,i.set(n,[o])):r>=s.length?(o=new Ku,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function $g(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new ke};break;case"SpotLight":t={position:new D,direction:new D,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Yg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Zg=0;function Jg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Kg(i){let e=new $g,t=Yg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let r=new D,s=new je,o=new je;function a(c){let u=0,h=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,x=0,S=0,m=0,p=0,C=0,E=0,_=0,g=0,v=0,y=0;c.sort(Jg);for(let w=0,b=c.length;w<b;w++){let L=c[w],U=L.color,k=L.intensity,G=L.distance,$=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=U.r*k,h+=U.g*k,f+=U.b*k;else if(L.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(L.sh.coefficients[J],k);y++}else if(L.isDirectionalLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ie=L.shadow,W=t.get(L);W.shadowIntensity=ie.intensity,W.shadowBias=ie.bias,W.shadowNormalBias=ie.normalBias,W.shadowRadius=ie.radius,W.shadowMapSize=ie.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=L.shadow.matrix,C++}n.directional[d]=J,d++}else if(L.isSpotLight){let J=e.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(U).multiplyScalar(k),J.distance=G,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,n.spot[S]=J;let ie=L.shadow;if(L.map&&(n.spotLightMap[g]=L.map,g++,ie.updateMatrices(L),L.castShadow&&v++),n.spotLightMatrix[S]=ie.matrix,L.castShadow){let W=t.get(L);W.shadowIntensity=ie.intensity,W.shadowBias=ie.bias,W.shadowNormalBias=ie.normalBias,W.shadowRadius=ie.radius,W.shadowMapSize=ie.mapSize,n.spotShadow[S]=W,n.spotShadowMap[S]=$,_++}S++}else if(L.isRectAreaLight){let J=e.get(L);J.color.copy(U).multiplyScalar(k),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=J,m++}else if(L.isPointLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let ie=L.shadow,W=t.get(L);W.shadowIntensity=ie.intensity,W.shadowBias=ie.bias,W.shadowNormalBias=ie.normalBias,W.shadowRadius=ie.radius,W.shadowMapSize=ie.mapSize,W.shadowCameraNear=ie.camera.near,W.shadowCameraFar=ie.camera.far,n.pointShadow[x]=W,n.pointShadowMap[x]=$,n.pointShadowMatrix[x]=L.shadow.matrix,E++}n.point[x]=J,x++}else if(L.isHemisphereLight){let J=e.get(L);J.skyColor.copy(L.color).multiplyScalar(k),J.groundColor.copy(L.groundColor).multiplyScalar(k),n.hemi[p]=J,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==x||R.spotLength!==S||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==C||R.numPointShadows!==E||R.numSpotShadows!==_||R.numSpotMaps!==g||R.numLightProbes!==y)&&(n.directional.length=d,n.spot.length=S,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=C,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=_+g-v,n.spotLightMap.length=g,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=y,R.directionalLength=d,R.pointLength=x,R.spotLength=S,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=C,R.numPointShadows=E,R.numSpotShadows=_,R.numSpotMaps=g,R.numLightProbes=y,n.version=Zg++)}function l(c,u){let h=0,f=0,d=0,x=0,S=0,m=u.matrixWorldInverse;for(let p=0,C=c.length;p<C;p++){let E=c[p];if(E.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),h++}else if(E.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),d++}else if(E.isRectAreaLight){let _=n.rectArea[x];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(E.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(E.width*.5,0,0),_.halfHeight.set(0,E.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),x++}else if(E.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){let _=n.hemi[S];_.direction.setFromMatrixPosition(E.matrixWorld),_.direction.transformDirection(m),S++}}}return{setup:a,setupView:l,state:n}}function ju(i){let e=new Kg(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function jg(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new ju(i),e.set(r,[a])):s>=o.length?(a=new ju(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ex=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function tx(i,e,t){let n=new Ri,r=new Le,s=new Le,o=new st,a=new Xo({depthPacking:gu}),l=new qo,c={},u=t.maxTextureSize,h={[ti]:Lt,[Lt]:ti,[hn]:hn},f=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:Qg,fragmentShader:ex}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new Kt;x.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new ot(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tc;let p=this.type;this.render=function(v,y,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;let w=i.getRenderTarget(),b=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(fi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let k=p!==Vn&&this.type===Vn,G=p===Vn&&this.type!==Vn;for(let $=0,J=v.length;$<J;$++){let ie=v[$],W=ie.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let se=W.getFrameExtents();if(r.multiply(se),s.copy(W.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/se.x),r.x=s.x*se.x,W.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/se.y),r.y=s.y*se.y,W.mapSize.y=s.y)),W.map===null||k===!0||G===!0){let me=this.type!==Vn?{minFilter:Jt,magFilter:Jt}:{};W.map!==null&&W.map.dispose(),W.map=new On(r.x,r.y,me),W.map.texture.name=ie.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let j=W.getViewportCount();for(let me=0;me<j;me++){let ve=W.getViewport(me);o.set(s.x*ve.x,s.y*ve.y,s.x*ve.z,s.y*ve.w),U.viewport(o),W.updateMatrices(ie,me),n=W.getFrustum(),_(y,R,W.camera,ie,this.type)}W.isPointLightShadow!==!0&&this.type===Vn&&C(W,R),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,b,L)};function C(v,y){let R=e.update(S);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new On(r.x,r.y)),f.uniforms.shadow_pass.value=v.map.texture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(y,null,R,f,S,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(y,null,R,d,S,null)}function E(v,y,R,w){let b=null,L=R.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(L!==void 0)b=L;else if(b=R.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let U=b.uuid,k=y.uuid,G=c[U];G===void 0&&(G={},c[U]=G);let $=G[k];$===void 0&&($=b.clone(),G[k]=$,y.addEventListener("dispose",g)),b=$}if(b.visible=y.visible,b.wireframe=y.wireframe,w===Vn?b.side=y.shadowSide!==null?y.shadowSide:y.side:b.side=y.shadowSide!==null?y.shadowSide:h[y.side],b.alphaMap=y.alphaMap,b.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,b.map=y.map,b.clipShadows=y.clipShadows,b.clippingPlanes=y.clippingPlanes,b.clipIntersection=y.clipIntersection,b.displacementMap=y.displacementMap,b.displacementScale=y.displacementScale,b.displacementBias=y.displacementBias,b.wireframeLinewidth=y.wireframeLinewidth,b.linewidth=y.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=i.properties.get(b);U.light=R}return b}function _(v,y,R,w,b){if(v.visible===!1)return;if(v.layers.test(y.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&b===Vn)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,v.matrixWorld);let k=e.update(v),G=v.material;if(Array.isArray(G)){let $=k.groups;for(let J=0,ie=$.length;J<ie;J++){let W=$[J],se=G[W.materialIndex];if(se&&se.visible){let j=E(v,se,w,b);v.onBeforeShadow(i,v,y,R,k,j,W),i.renderBufferDirect(R,null,k,j,v,W),v.onAfterShadow(i,v,y,R,k,j,W)}}}else if(G.visible){let $=E(v,G,w,b);v.onBeforeShadow(i,v,y,R,k,$,null),i.renderBufferDirect(R,null,k,$,v,null),v.onAfterShadow(i,v,y,R,k,$,null)}}let U=v.children;for(let k=0,G=U.length;k<G;k++)_(U[k],y,R,w,b)}function g(v){v.target.removeEventListener("dispose",g);for(let R in c){let w=c[R],b=v.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var nx={[sa]:oa,[aa]:fa,[la]:ua,[Qi]:ca,[oa]:sa,[fa]:aa,[ua]:la,[ca]:Qi};function ix(i,e){function t(){let O=!1,xe=new st,_e=null,Pe=new st(0,0,0,0);return{setMask:function(he){_e!==he&&!O&&(i.colorMask(he,he,he,he),_e=he)},setLocked:function(he){O=he},setClear:function(he,re,De,We,pt){pt===!0&&(he*=We,re*=We,De*=We),xe.set(he,re,De,We),Pe.equals(xe)===!1&&(i.clearColor(he,re,De,We),Pe.copy(xe))},reset:function(){O=!1,_e=null,Pe.set(-1,0,0,0)}}}function n(){let O=!1,xe=!1,_e=null,Pe=null,he=null;return{setReversed:function(re){if(xe!==re){let De=e.get("EXT_clip_control");re?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),xe=re;let We=he;he=null,this.setClear(We)}},getReversed:function(){return xe},setTest:function(re){re?z(i.DEPTH_TEST):B(i.DEPTH_TEST)},setMask:function(re){_e!==re&&!O&&(i.depthMask(re),_e=re)},setFunc:function(re){if(xe&&(re=nx[re]),Pe!==re){switch(re){case sa:i.depthFunc(i.NEVER);break;case oa:i.depthFunc(i.ALWAYS);break;case aa:i.depthFunc(i.LESS);break;case Qi:i.depthFunc(i.LEQUAL);break;case la:i.depthFunc(i.EQUAL);break;case ca:i.depthFunc(i.GEQUAL);break;case fa:i.depthFunc(i.GREATER);break;case ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=re}},setLocked:function(re){O=re},setClear:function(re){he!==re&&(xe&&(re=1-re),i.clearDepth(re),he=re)},reset:function(){O=!1,_e=null,Pe=null,he=null,xe=!1}}}function r(){let O=!1,xe=null,_e=null,Pe=null,he=null,re=null,De=null,We=null,pt=null;return{setTest:function(lt){O||(lt?z(i.STENCIL_TEST):B(i.STENCIL_TEST))},setMask:function(lt){xe!==lt&&!O&&(i.stencilMask(lt),xe=lt)},setFunc:function(lt,Xn,Bn){(_e!==lt||Pe!==Xn||he!==Bn)&&(i.stencilFunc(lt,Xn,Bn),_e=lt,Pe=Xn,he=Bn)},setOp:function(lt,Xn,Bn){(re!==lt||De!==Xn||We!==Bn)&&(i.stencilOp(lt,Xn,Bn),re=lt,De=Xn,We=Bn)},setLocked:function(lt){O=lt},setClear:function(lt){pt!==lt&&(i.clearStencil(lt),pt=lt)},reset:function(){O=!1,xe=null,_e=null,Pe=null,he=null,re=null,De=null,We=null,pt=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],x=null,S=!1,m=null,p=null,C=null,E=null,_=null,g=null,v=null,y=new ke(0,0,0),R=0,w=!1,b=null,L=null,U=null,k=null,G=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ie=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(W)[1]),J=ie>=1):W.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),J=ie>=2);let se=null,j={},me=i.getParameter(i.SCISSOR_BOX),ve=i.getParameter(i.VIEWPORT),Xe=new st().fromArray(me),oe=new st().fromArray(ve);function I(O,xe,_e,Pe){let he=new Uint8Array(4),re=i.createTexture();i.bindTexture(O,re),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<_e;De++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(xe+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return re}let F={};F[i.TEXTURE_2D]=I(i.TEXTURE_2D,i.TEXTURE_2D,1),F[i.TEXTURE_CUBE_MAP]=I(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[i.TEXTURE_2D_ARRAY]=I(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),F[i.TEXTURE_3D]=I(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(i.DEPTH_TEST),o.setFunc(Qi),le(!1),ge(ec),z(i.CULL_FACE),ue(fi);function z(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function B(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function Q(O,xe){return h[O]!==xe?(i.bindFramebuffer(O,xe),h[O]=xe,O===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=xe),O===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function q(O,xe){let _e=d,Pe=!1;if(O){_e=f.get(xe),_e===void 0&&(_e=[],f.set(xe,_e));let he=O.textures;if(_e.length!==he.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let re=0,De=he.length;re<De;re++)_e[re]=i.COLOR_ATTACHMENT0+re;_e.length=he.length,Pe=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(_e)}function ee(O){return x!==O?(i.useProgram(O),x=O,!0):!1}let fe={[Ci]:i.FUNC_ADD,[Hf]:i.FUNC_SUBTRACT,[Gf]:i.FUNC_REVERSE_SUBTRACT};fe[Wf]=i.MIN,fe[Xf]=i.MAX;let P={[qf]:i.ZERO,[$f]:i.ONE,[Yf]:i.SRC_COLOR,[Co]:i.SRC_ALPHA,[eu]:i.SRC_ALPHA_SATURATE,[jf]:i.DST_COLOR,[Jf]:i.DST_ALPHA,[Zf]:i.ONE_MINUS_SRC_COLOR,[Eo]:i.ONE_MINUS_SRC_ALPHA,[Qf]:i.ONE_MINUS_DST_COLOR,[Kf]:i.ONE_MINUS_DST_ALPHA,[tu]:i.CONSTANT_COLOR,[nu]:i.ONE_MINUS_CONSTANT_COLOR,[iu]:i.CONSTANT_ALPHA,[ru]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(O,xe,_e,Pe,he,re,De,We,pt,lt){if(O===fi){S===!0&&(B(i.BLEND),S=!1);return}if(S===!1&&(z(i.BLEND),S=!0),O!==Vf){if(O!==m||lt!==w){if((p!==Ci||_!==Ci)&&(i.blendEquation(i.FUNC_ADD),p=Ci,_=Ci),lt)switch(O){case ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nc:i.blendFunc(i.ONE,i.ONE);break;case ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ic:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}C=null,E=null,g=null,v=null,y.set(0,0,0),R=0,m=O,w=lt}return}he=he||xe,re=re||_e,De=De||Pe,(xe!==p||he!==_)&&(i.blendEquationSeparate(fe[xe],fe[he]),p=xe,_=he),(_e!==C||Pe!==E||re!==g||De!==v)&&(i.blendFuncSeparate(P[_e],P[Pe],P[re],P[De]),C=_e,E=Pe,g=re,v=De),(We.equals(y)===!1||pt!==R)&&(i.blendColor(We.r,We.g,We.b,pt),y.copy(We),R=pt),m=O,w=!1}function ae(O,xe){O.side===hn?B(i.CULL_FACE):z(i.CULL_FACE);let _e=O.side===Lt;xe&&(_e=!_e),le(_e),O.blending===ji&&O.transparent===!1?ue(fi):ue(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);let Pe=O.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ne(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?z(i.SAMPLE_ALPHA_TO_COVERAGE):B(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(O){b!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),b=O)}function ge(O){O!==kf?(z(i.CULL_FACE),O!==L&&(O===ec?i.cullFace(i.BACK):O===zf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):B(i.CULL_FACE),L=O}function ze(O){O!==U&&(J&&i.lineWidth(O),U=O)}function ne(O,xe,_e){O?(z(i.POLYGON_OFFSET_FILL),(k!==xe||G!==_e)&&(i.polygonOffset(xe,_e),k=xe,G=_e)):B(i.POLYGON_OFFSET_FILL)}function we(O){O?z(i.SCISSOR_TEST):B(i.SCISSOR_TEST)}function et(O){O===void 0&&(O=i.TEXTURE0+$-1),se!==O&&(i.activeTexture(O),se=O)}function Ae(O,xe,_e){_e===void 0&&(se===null?_e=i.TEXTURE0+$-1:_e=se);let Pe=j[_e];Pe===void 0&&(Pe={type:void 0,texture:void 0},j[_e]=Pe),(Pe.type!==O||Pe.texture!==xe)&&(se!==_e&&(i.activeTexture(_e),se=_e),i.bindTexture(O,xe||F[O]),Pe.type=O,Pe.texture=xe)}function A(){let O=j[se];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function X(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function te(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function de(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Re(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Te(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ce(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function be(O){Xe.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Xe.copy(O))}function Oe(O){oe.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),oe.copy(O))}function Ue(O,xe){let _e=c.get(xe);_e===void 0&&(_e=new WeakMap,c.set(xe,_e));let Pe=_e.get(O);Pe===void 0&&(Pe=i.getUniformBlockIndex(xe,O.name),_e.set(O,Pe))}function Se(O,xe){let Pe=c.get(xe).get(O);l.get(xe)!==Pe&&(i.uniformBlockBinding(xe,Pe,O.__bindingPointIndex),l.set(xe,Pe))}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},se=null,j={},h={},f=new WeakMap,d=[],x=null,S=!1,m=null,p=null,C=null,E=null,_=null,g=null,v=null,y=new ke(0,0,0),R=0,w=!1,b=null,L=null,U=null,k=null,G=null,Xe.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:z,disable:B,bindFramebuffer:Q,drawBuffers:q,useProgram:ee,setBlending:ue,setMaterial:ae,setFlipSided:le,setCullFace:ge,setLineWidth:ze,setPolygonOffset:ne,setScissorTest:we,activeTexture:et,bindTexture:Ae,unbindTexture:A,compressedTexImage2D:M,compressedTexImage3D:N,texImage2D:Te,texImage3D:ce,updateUBOMapping:Ue,uniformBlockBinding:Se,texStorage2D:de,texStorage3D:Re,texSubImage2D:X,texSubImage3D:te,compressedTexSubImage2D:K,compressedTexSubImage3D:Ee,scissor:be,viewport:Oe,reset:qe}}function rx(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,M){return d?new OffscreenCanvas(A,M):bs("canvas")}function S(A,M,N){let X=1,te=Ae(A);if((te.width>N||te.height>N)&&(X=N/Math.max(te.width,te.height)),X<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let K=Math.floor(X*te.width),Ee=Math.floor(X*te.height);h===void 0&&(h=x(K,Ee));let de=M?x(K,Ee):h;return de.width=K,de.height=Ee,de.getContext("2d").drawImage(A,0,0,K,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+K+"x"+Ee+")."),de}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function C(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(A,M,N,X,te=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let K=M;if(M===i.RED&&(N===i.FLOAT&&(K=i.R32F),N===i.HALF_FLOAT&&(K=i.R16F),N===i.UNSIGNED_BYTE&&(K=i.R8)),M===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.R8UI),N===i.UNSIGNED_SHORT&&(K=i.R16UI),N===i.UNSIGNED_INT&&(K=i.R32UI),N===i.BYTE&&(K=i.R8I),N===i.SHORT&&(K=i.R16I),N===i.INT&&(K=i.R32I)),M===i.RG&&(N===i.FLOAT&&(K=i.RG32F),N===i.HALF_FLOAT&&(K=i.RG16F),N===i.UNSIGNED_BYTE&&(K=i.RG8)),M===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.RG8UI),N===i.UNSIGNED_SHORT&&(K=i.RG16UI),N===i.UNSIGNED_INT&&(K=i.RG32UI),N===i.BYTE&&(K=i.RG8I),N===i.SHORT&&(K=i.RG16I),N===i.INT&&(K=i.RG32I)),M===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.RGB8UI),N===i.UNSIGNED_SHORT&&(K=i.RGB16UI),N===i.UNSIGNED_INT&&(K=i.RGB32UI),N===i.BYTE&&(K=i.RGB8I),N===i.SHORT&&(K=i.RGB16I),N===i.INT&&(K=i.RGB32I)),M===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),N===i.UNSIGNED_INT&&(K=i.RGBA32UI),N===i.BYTE&&(K=i.RGBA8I),N===i.SHORT&&(K=i.RGBA16I),N===i.INT&&(K=i.RGBA32I)),M===i.RGB&&(N===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),M===i.RGBA){let Ee=te?Ss:nt.getTransfer(X);N===i.FLOAT&&(K=i.RGBA32F),N===i.HALF_FLOAT&&(K=i.RGBA16F),N===i.UNSIGNED_BYTE&&(K=Ee===ft?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(A,M){let N;return A?M===null||M===Di||M===Xr?N=i.DEPTH24_STENCIL8:M===Ln?N=i.DEPTH32F_STENCIL8:M===Gr&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Di||M===Xr?N=i.DEPTH_COMPONENT24:M===Ln?N=i.DEPTH_COMPONENT32F:M===Gr&&(N=i.DEPTH_COMPONENT16),N}function g(A,M){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Jt&&A.minFilter!==Tn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function v(A){let M=A.target;M.removeEventListener("dispose",v),R(M),M.isVideoTexture&&u.delete(M)}function y(A){let M=A.target;M.removeEventListener("dispose",y),b(M)}function R(A){let M=n.get(A);if(M.__webglInit===void 0)return;let N=A.source,X=f.get(N);if(X){let te=X[M.__cacheKey];te.usedTimes--,te.usedTimes===0&&w(A),Object.keys(X).length===0&&f.delete(N)}n.remove(A)}function w(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let N=A.source,X=f.get(N);delete X[M.__cacheKey],o.memory.textures--}function b(A){let M=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(M.__webglFramebuffer[X]))for(let te=0;te<M.__webglFramebuffer[X].length;te++)i.deleteFramebuffer(M.__webglFramebuffer[X][te]);else i.deleteFramebuffer(M.__webglFramebuffer[X]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[X])}else{if(Array.isArray(M.__webglFramebuffer))for(let X=0;X<M.__webglFramebuffer.length;X++)i.deleteFramebuffer(M.__webglFramebuffer[X]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let X=0;X<M.__webglColorRenderbuffer.length;X++)M.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[X]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let N=A.textures;for(let X=0,te=N.length;X<te;X++){let K=n.get(N[X]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(N[X])}n.remove(A)}let L=0;function U(){L=0}function k(){let A=L;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),L+=1,A}function G(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function $(A,M){let N=n.get(A);if(A.isVideoTexture&&we(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&N.__version!==A.version){let X=A.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(N,A,M);return}}else A.isExternalTexture&&(N.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+M)}function J(A,M){let N=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){F(N,A,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+M)}function ie(A,M){let N=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){F(N,A,M);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+M)}function W(A,M){let N=n.get(A);if(A.version>0&&N.__version!==A.version){z(N,A,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+M)}let se={[Ro]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[Po]:i.MIRRORED_REPEAT},j={[Jt]:i.NEAREST,[pu]:i.NEAREST_MIPMAP_NEAREST,[ks]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[ma]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},me={[_u]:i.NEVER,[wu]:i.ALWAYS,[yu]:i.LESS,[hc]:i.LEQUAL,[vu]:i.EQUAL,[bu]:i.GEQUAL,[Su]:i.GREATER,[Mu]:i.NOTEQUAL};function ve(A,M){if(M.type===Ln&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Tn||M.magFilter===ma||M.magFilter===ks||M.magFilter===Li||M.minFilter===Tn||M.minFilter===ma||M.minFilter===ks||M.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,se[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,se[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,se[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,j[M.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,j[M.minFilter]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,me[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Jt||M.minFilter!==ks&&M.minFilter!==Li||M.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Xe(A,M){let N=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",v));let X=M.source,te=f.get(X);te===void 0&&(te={},f.set(X,te));let K=G(M);if(K!==A.__cacheKey){te[K]===void 0&&(te[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),te[K].usedTimes++;let Ee=te[A.__cacheKey];Ee!==void 0&&(te[A.__cacheKey].usedTimes--,Ee.usedTimes===0&&w(M)),A.__cacheKey=K,A.__webglTexture=te[K].texture}return N}function oe(A,M,N){return Math.floor(Math.floor(A/N)/M)}function I(A,M,N,X){let K=A.updateRanges;if(K.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,N,X,M.data);else{K.sort((ce,be)=>ce.start-be.start);let Ee=0;for(let ce=1;ce<K.length;ce++){let be=K[Ee],Oe=K[ce],Ue=be.start+be.count,Se=oe(Oe.start,M.width,4),qe=oe(be.start,M.width,4);Oe.start<=Ue+1&&Se===qe&&oe(Oe.start+Oe.count-1,M.width,4)===Se?be.count=Math.max(be.count,Oe.start+Oe.count-be.start):(++Ee,K[Ee]=Oe)}K.length=Ee+1;let de=i.getParameter(i.UNPACK_ROW_LENGTH),Re=i.getParameter(i.UNPACK_SKIP_PIXELS),Te=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let ce=0,be=K.length;ce<be;ce++){let Oe=K[ce],Ue=Math.floor(Oe.start/4),Se=Math.ceil(Oe.count/4),qe=Ue%M.width,O=Math.floor(Ue/M.width),xe=Se,_e=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,qe,O,xe,_e,N,X,M.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,de),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),i.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function F(A,M,N){let X=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(X=i.TEXTURE_3D);let te=Xe(A,M),K=M.source;t.bindTexture(X,A.__webglTexture,i.TEXTURE0+N);let Ee=n.get(K);if(K.version!==Ee.__version||te===!0){t.activeTexture(i.TEXTURE0+N);let de=nt.getPrimaries(nt.workingColorSpace),Re=M.colorSpace===di?null:nt.getPrimaries(M.colorSpace),Te=M.colorSpace===di||de===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let ce=S(M.image,!1,r.maxTextureSize);ce=et(M,ce);let be=s.convert(M.format,M.colorSpace),Oe=s.convert(M.type),Ue=E(M.internalFormat,be,Oe,M.colorSpace,M.isVideoTexture);ve(X,M);let Se,qe=M.mipmaps,O=M.isVideoTexture!==!0,xe=Ee.__version===void 0||te===!0,_e=K.dataReady,Pe=g(M,ce);if(M.isDepthTexture)Ue=_(M.format===qr,M.type),xe&&(O?t.texStorage2D(i.TEXTURE_2D,1,Ue,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Ue,ce.width,ce.height,0,be,Oe,null));else if(M.isDataTexture)if(qe.length>0){O&&xe&&t.texStorage2D(i.TEXTURE_2D,Pe,Ue,qe[0].width,qe[0].height);for(let he=0,re=qe.length;he<re;he++)Se=qe[he],O?_e&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Se.width,Se.height,be,Oe,Se.data):t.texImage2D(i.TEXTURE_2D,he,Ue,Se.width,Se.height,0,be,Oe,Se.data);M.generateMipmaps=!1}else O?(xe&&t.texStorage2D(i.TEXTURE_2D,Pe,Ue,ce.width,ce.height),_e&&I(M,ce,be,Oe)):t.texImage2D(i.TEXTURE_2D,0,Ue,ce.width,ce.height,0,be,Oe,ce.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){O&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,Ue,qe[0].width,qe[0].height,ce.depth);for(let he=0,re=qe.length;he<re;he++)if(Se=qe[he],M.format!==pn)if(be!==null)if(O){if(_e)if(M.layerUpdates.size>0){let De=Sc(Se.width,Se.height,M.format,M.type);for(let We of M.layerUpdates){let pt=Se.data.subarray(We*De/Se.data.BYTES_PER_ELEMENT,(We+1)*De/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,We,Se.width,Se.height,1,be,pt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Se.width,Se.height,ce.depth,be,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,Ue,Se.width,Se.height,ce.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?_e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Se.width,Se.height,ce.depth,be,Oe,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,Ue,Se.width,Se.height,ce.depth,0,be,Oe,Se.data)}else{O&&xe&&t.texStorage2D(i.TEXTURE_2D,Pe,Ue,qe[0].width,qe[0].height);for(let he=0,re=qe.length;he<re;he++)Se=qe[he],M.format!==pn?be!==null?O?_e&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,Se.width,Se.height,be,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,he,Ue,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?_e&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Se.width,Se.height,be,Oe,Se.data):t.texImage2D(i.TEXTURE_2D,he,Ue,Se.width,Se.height,0,be,Oe,Se.data)}else if(M.isDataArrayTexture)if(O){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,Ue,ce.width,ce.height,ce.depth),_e)if(M.layerUpdates.size>0){let he=Sc(ce.width,ce.height,M.format,M.type);for(let re of M.layerUpdates){let De=ce.data.subarray(re*he/ce.data.BYTES_PER_ELEMENT,(re+1)*he/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,ce.width,ce.height,1,be,Oe,De)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,be,Oe,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ue,ce.width,ce.height,ce.depth,0,be,Oe,ce.data);else if(M.isData3DTexture)O?(xe&&t.texStorage3D(i.TEXTURE_3D,Pe,Ue,ce.width,ce.height,ce.depth),_e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,be,Oe,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Ue,ce.width,ce.height,ce.depth,0,be,Oe,ce.data);else if(M.isFramebufferTexture){if(xe)if(O)t.texStorage2D(i.TEXTURE_2D,Pe,Ue,ce.width,ce.height);else{let he=ce.width,re=ce.height;for(let De=0;De<Pe;De++)t.texImage2D(i.TEXTURE_2D,De,Ue,he,re,0,be,Oe,null),he>>=1,re>>=1}}else if(qe.length>0){if(O&&xe){let he=Ae(qe[0]);t.texStorage2D(i.TEXTURE_2D,Pe,Ue,he.width,he.height)}for(let he=0,re=qe.length;he<re;he++)Se=qe[he],O?_e&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,be,Oe,Se):t.texImage2D(i.TEXTURE_2D,he,Ue,be,Oe,Se);M.generateMipmaps=!1}else if(O){if(xe){let he=Ae(ce);t.texStorage2D(i.TEXTURE_2D,Pe,Ue,he.width,he.height)}_e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Oe,ce)}else t.texImage2D(i.TEXTURE_2D,0,Ue,be,Oe,ce);m(M)&&p(X),Ee.__version=K.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function z(A,M,N){if(M.image.length!==6)return;let X=Xe(A,M),te=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+N);let K=n.get(te);if(te.version!==K.__version||X===!0){t.activeTexture(i.TEXTURE0+N);let Ee=nt.getPrimaries(nt.workingColorSpace),de=M.colorSpace===di?null:nt.getPrimaries(M.colorSpace),Re=M.colorSpace===di||Ee===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Te=M.isCompressedTexture||M.image[0].isCompressedTexture,ce=M.image[0]&&M.image[0].isDataTexture,be=[];for(let re=0;re<6;re++)!Te&&!ce?be[re]=S(M.image[re],!0,r.maxCubemapSize):be[re]=ce?M.image[re].image:M.image[re],be[re]=et(M,be[re]);let Oe=be[0],Ue=s.convert(M.format,M.colorSpace),Se=s.convert(M.type),qe=E(M.internalFormat,Ue,Se,M.colorSpace),O=M.isVideoTexture!==!0,xe=K.__version===void 0||X===!0,_e=te.dataReady,Pe=g(M,Oe);ve(i.TEXTURE_CUBE_MAP,M);let he;if(Te){O&&xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,qe,Oe.width,Oe.height);for(let re=0;re<6;re++){he=be[re].mipmaps;for(let De=0;De<he.length;De++){let We=he[De];M.format!==pn?Ue!==null?O?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,0,0,We.width,We.height,Ue,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,qe,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,0,0,We.width,We.height,Ue,Se,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,qe,We.width,We.height,0,Ue,Se,We.data)}}}else{if(he=M.mipmaps,O&&xe){he.length>0&&Pe++;let re=Ae(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,qe,re.width,re.height)}for(let re=0;re<6;re++)if(ce){O?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,be[re].width,be[re].height,Ue,Se,be[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,qe,be[re].width,be[re].height,0,Ue,Se,be[re].data);for(let De=0;De<he.length;De++){let pt=he[De].image[re].image;O?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,0,0,pt.width,pt.height,Ue,Se,pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,qe,pt.width,pt.height,0,Ue,Se,pt.data)}}else{O?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ue,Se,be[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,qe,Ue,Se,be[re]);for(let De=0;De<he.length;De++){let We=he[De];O?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,0,0,Ue,Se,We.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,qe,Ue,Se,We.image[re])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),K.__version=te.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function B(A,M,N,X,te,K){let Ee=s.convert(N.format,N.colorSpace),de=s.convert(N.type),Re=E(N.internalFormat,Ee,de,N.colorSpace),Te=n.get(M),ce=n.get(N);if(ce.__renderTarget=M,!Te.__hasExternalTextures){let be=Math.max(1,M.width>>K),Oe=Math.max(1,M.height>>K);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,K,Re,be,Oe,M.depth,0,Ee,de,null):t.texImage2D(te,K,Re,be,Oe,0,Ee,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ne(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,te,ce.__webglTexture,0,ze(M)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,te,ce.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(A,M,N){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let X=M.depthTexture,te=X&&X.isDepthTexture?X.type:null,K=_(M.stencilBuffer,te),Ee=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=ze(M);ne(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,K,M.width,M.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,K,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,K,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,A)}else{let X=M.textures;for(let te=0;te<X.length;te++){let K=X[te],Ee=s.convert(K.format,K.colorSpace),de=s.convert(K.type),Re=E(K.internalFormat,Ee,de,K.colorSpace),Te=ze(M);N&&ne(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,Re,M.width,M.height):ne(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,Re,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Re,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function q(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(M.depthTexture);X.__renderTarget=M,(!X.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),$(M.depthTexture,0);let te=X.__webglTexture,K=ze(M);if(M.depthTexture.format===Ur)ne(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(M.depthTexture.format===qr)ne(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function ee(A){let M=n.get(A),N=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let X=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),X){let te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,X.removeEventListener("dispose",te)};X.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=X}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");let X=A.texture.mipmaps;X&&X.length>0?q(M.__webglFramebuffer[0],A):q(M.__webglFramebuffer,A)}else if(N){M.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[X]),M.__webglDepthbuffer[X]===void 0)M.__webglDepthbuffer[X]=i.createRenderbuffer(),Q(M.__webglDepthbuffer[X],A,!1);else{let te=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,K)}}else{let X=A.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Q(M.__webglDepthbuffer,A,!1);else{let te=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,K)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(A,M,N){let X=n.get(A);M!==void 0&&B(X.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&ee(A)}function P(A){let M=A.texture,N=n.get(A),X=n.get(M);A.addEventListener("dispose",y);let te=A.textures,K=A.isWebGLCubeRenderTarget===!0,Ee=te.length>1;if(Ee||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=M.version,o.memory.textures++),K){N.__webglFramebuffer=[];for(let de=0;de<6;de++)if(M.mipmaps&&M.mipmaps.length>0){N.__webglFramebuffer[de]=[];for(let Re=0;Re<M.mipmaps.length;Re++)N.__webglFramebuffer[de][Re]=i.createFramebuffer()}else N.__webglFramebuffer[de]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){N.__webglFramebuffer=[];for(let de=0;de<M.mipmaps.length;de++)N.__webglFramebuffer[de]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let de=0,Re=te.length;de<Re;de++){let Te=n.get(te[de]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&ne(A)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let de=0;de<te.length;de++){let Re=te[de];N.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[de]);let Te=s.convert(Re.format,Re.colorSpace),ce=s.convert(Re.type),be=E(Re.internalFormat,Te,ce,Re.colorSpace,A.isXRRenderTarget===!0),Oe=ze(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,be,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,N.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Q(N.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),ve(i.TEXTURE_CUBE_MAP,M);for(let de=0;de<6;de++)if(M.mipmaps&&M.mipmaps.length>0)for(let Re=0;Re<M.mipmaps.length;Re++)B(N.__webglFramebuffer[de][Re],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Re);else B(N.__webglFramebuffer[de],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let de=0,Re=te.length;de<Re;de++){let Te=te[de],ce=n.get(Te),be=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(be=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,ce.__webglTexture),ve(be,Te),B(N.__webglFramebuffer,A,Te,i.COLOR_ATTACHMENT0+de,be,0),m(Te)&&p(be)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(de=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,X.__webglTexture),ve(de,M),M.mipmaps&&M.mipmaps.length>0)for(let Re=0;Re<M.mipmaps.length;Re++)B(N.__webglFramebuffer[Re],A,M,i.COLOR_ATTACHMENT0,de,Re);else B(N.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,de,0);m(M)&&p(de),t.unbindTexture()}A.depthBuffer&&ee(A)}function ue(A){let M=A.textures;for(let N=0,X=M.length;N<X;N++){let te=M[N];if(m(te)){let K=C(A),Ee=n.get(te).__webglTexture;t.bindTexture(K,Ee),p(K),t.unbindTexture()}}}let ae=[],le=[];function ge(A){if(A.samples>0){if(ne(A)===!1){let M=A.textures,N=A.width,X=A.height,te=i.COLOR_BUFFER_BIT,K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(A),de=M.length>1;if(de)for(let Te=0;Te<M.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let Re=A.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Te=0;Te<M.length;Te++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Te]);let ce=n.get(M[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,N,X,0,0,N,X,te,i.NEAREST),l===!0&&(ae.length=0,le.length=0,ae.push(i.COLOR_ATTACHMENT0+Te),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ae.push(K),le.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,le)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Te=0;Te<M.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Te]);let ce=n.get(M[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ze(A){return Math.min(r.maxSamples,A.samples)}function ne(A){let M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function we(A){let M=o.render.frame;u.get(A)!==M&&(u.set(A,M),A.update())}function et(A,M){let N=A.colorSpace,X=A.format,te=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||N!==er&&N!==di&&(nt.getTransfer(N)===ft?(X!==pn||te!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),M}function Ae(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=U,this.setTexture2D=$,this.setTexture2DArray=J,this.setTexture3D=ie,this.setTextureCube=W,this.rebindTextures=fe,this.setupRenderTarget=P,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=B,this.useMultisampledRTT=ne}function sx(i,e){function t(n,r=di){let s,o=nt.getTransfer(r);if(n===In)return i.UNSIGNED_BYTE;if(n===xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_a)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===oc)return i.BYTE;if(n===ac)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===ga)return i.INT;if(n===Di)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===Wr)return i.HALF_FLOAT;if(n===fc)return i.ALPHA;if(n===uc)return i.RGB;if(n===pn)return i.RGBA;if(n===Ur)return i.DEPTH_COMPONENT;if(n===qr)return i.DEPTH_STENCIL;if(n===ya)return i.RED;if(n===va)return i.RED_INTEGER;if(n===dc)return i.RG;if(n===Sa)return i.RG_INTEGER;if(n===Ma)return i.RGBA_INTEGER;if(n===zs||n===Vs||n===Hs||n===Gs)if(o===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===zs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===zs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ba||n===wa||n===Aa||n===Ta)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ba)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Aa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ta)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ca||n===Ea||n===Ra)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ca||n===Ea)return o===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ra)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pa||n===Ia||n===La||n===Da||n===Ua||n===Fa||n===Ba||n===Na||n===Oa||n===ka||n===za||n===Va||n===Ha||n===Ga)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Pa)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ia)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===La)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Da)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ua)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fa)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ba)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Na)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oa)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ka)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===za)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Va)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ha)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ga)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wa||n===Xa||n===qa)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Wa)return o===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$a||n===Ya||n===Za||n===Ja)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===$a)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ya)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Za)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ja)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ax=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Is(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new En({vertexShader:ox,fragmentShader:ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fc=class extends ni{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,x=null,S=typeof XRWebGLBinding<"u",m=new Uc,p={},C=t.getContextAttributes(),E=null,_=null,g=[],v=[],y=new Le,R=null,w=new Gt;w.viewport=new st;let b=new Gt;b.viewport=new st;let L=[w,b],U=new ia,k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let z=g[F];return z===void 0&&(z=new kr,g[F]=z),z.getTargetRaySpace()},this.getControllerGrip=function(F){let z=g[F];return z===void 0&&(z=new kr,g[F]=z),z.getGripSpace()},this.getHand=function(F){let z=g[F];return z===void 0&&(z=new kr,g[F]=z),z.getHandSpace()};function $(F){let z=v.indexOf(F.inputSource);if(z===-1)return;let B=g[z];B!==void 0&&(B.update(F.inputSource,F.frame,c||o),B.dispatchEvent({type:F.type,data:F.inputSource}))}function J(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",J),r.removeEventListener("inputsourceschange",ie);for(let F=0;F<g.length;F++){let z=v[F];z!==null&&(v[F]=null,g[F].disconnect(z))}k=null,G=null,m.reset();for(let F in p)delete p[F];e.setRenderTarget(E),d=null,f=null,h=null,r=null,_=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){s=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&S&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(F){if(r=F,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",J),r.addEventListener("inputsourceschange",ie),C.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(y),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let B=null,Q=null,q=null;C.depth&&(q=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,B=C.stencil?qr:Ur,Q=C.stencil?Xr:Di);let ee={colorFormat:t.RGBA8,depthFormat:q,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(ee),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new On(f.textureWidth,f.textureHeight,{format:pn,type:In,depthTexture:new Ps(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let B={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,B),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new On(d.framebufferWidth,d.framebufferHeight,{format:pn,type:In,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(F){for(let z=0;z<F.removed.length;z++){let B=F.removed[z],Q=v.indexOf(B);Q>=0&&(v[Q]=null,g[Q].disconnect(B))}for(let z=0;z<F.added.length;z++){let B=F.added[z],Q=v.indexOf(B);if(Q===-1){for(let ee=0;ee<g.length;ee++)if(ee>=v.length){v.push(B),Q=ee;break}else if(v[ee]===null){v[ee]=B,Q=ee;break}if(Q===-1)break}let q=g[Q];q&&q.connect(B)}}let W=new D,se=new D;function j(F,z,B){W.setFromMatrixPosition(z.matrixWorld),se.setFromMatrixPosition(B.matrixWorld);let Q=W.distanceTo(se),q=z.projectionMatrix.elements,ee=B.projectionMatrix.elements,fe=q[14]/(q[10]-1),P=q[14]/(q[10]+1),ue=(q[9]+1)/q[5],ae=(q[9]-1)/q[5],le=(q[8]-1)/q[0],ge=(ee[8]+1)/ee[0],ze=fe*le,ne=fe*ge,we=Q/(-le+ge),et=we*-le;if(z.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(et),F.translateZ(we),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),q[10]===-1)F.projectionMatrix.copy(z.projectionMatrix),F.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let Ae=fe+we,A=P+we,M=ze-et,N=ne+(Q-et),X=ue*P/A*Ae,te=ae*P/A*Ae;F.projectionMatrix.makePerspective(M,N,X,te,Ae,A),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function me(F,z){z===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(z.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(r===null)return;let z=F.near,B=F.far;m.texture!==null&&(m.depthNear>0&&(z=m.depthNear),m.depthFar>0&&(B=m.depthFar)),U.near=b.near=w.near=z,U.far=b.far=w.far=B,(k!==U.near||G!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),k=U.near,G=U.far),U.layers.mask=F.layers.mask|6,w.layers.mask=U.layers.mask&3,b.layers.mask=U.layers.mask&5;let Q=F.parent,q=U.cameras;me(U,Q);for(let ee=0;ee<q.length;ee++)me(q[ee],Q);q.length===2?j(U,w,b):U.projectionMatrix.copy(w.projectionMatrix),ve(F,U,Q)};function ve(F,z,B){B===null?F.matrix.copy(z.matrixWorld):(F.matrix.copy(B.matrixWorld),F.matrix.invert(),F.matrix.multiply(z.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(z.projectionMatrix),F.projectionMatrixInverse.copy(z.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Fr*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(F){l=F,f!==null&&(f.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(F){return p[F]};let Xe=null;function oe(F,z){if(u=z.getViewerPose(c||o),x=z,u!==null){let B=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Q=!1;B.length!==U.cameras.length&&(U.cameras.length=0,Q=!0);for(let P=0;P<B.length;P++){let ue=B[P],ae=null;if(d!==null)ae=d.getViewport(ue);else{let ge=h.getViewSubImage(f,ue);ae=ge.viewport,P===0&&(e.setRenderTargetTextures(_,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(_))}let le=L[P];le===void 0&&(le=new Gt,le.layers.enable(P),le.viewport=new st,L[P]=le),le.matrix.fromArray(ue.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(ue.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(ae.x,ae.y,ae.width,ae.height),P===0&&(U.matrix.copy(le.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Q===!0&&U.cameras.push(le)}let q=r.enabledFeatures;if(q&&q.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){h=n.getBinding();let P=h.getDepthInformation(B[0]);P&&P.isValid&&P.texture&&m.init(P,r.renderState)}if(q&&q.includes("camera-access")&&S){e.state.unbindTexture(),h=n.getBinding();for(let P=0;P<B.length;P++){let ue=B[P].camera;if(ue){let ae=p[ue];ae||(ae=new Is,p[ue]=ae);let le=h.getCameraImage(ue);ae.sourceTexture=le}}}}for(let B=0;B<g.length;B++){let Q=v[B],q=g[B];Q!==null&&q!==void 0&&q.update(Q,z,c||o)}Xe&&Xe(F,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),x=null}let I=new Qu;I.setAnimationLoop(oe),this.setAnimationLoop=function(F){Xe=F},this.dispose=function(){}}},lr=new fn,lx=new je;function cx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,xc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,C,E,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),x(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),S(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,C,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Lt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Lt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let C=e.get(p),E=C.envMap,_=C.envMapRotation;E&&(m.envMap.value=E,lr.copy(_),lr.x*=-1,lr.y*=-1,lr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),m.envMapRotation.value.setFromMatrix4(lx.makeRotationFromEuler(lr)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,C,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*C,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,C){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Lt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=C.texture,m.transmissionSamplerSize.value.set(C.width,C.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function S(m,p){let C=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(C.matrixWorld),m.nearDistance.value=C.shadow.camera.near,m.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function fx(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(C,E){let _=E.program;n.uniformBlockBinding(C,_)}function c(C,E){let _=r[C.id];_===void 0&&(x(C),_=u(C),r[C.id]=_,C.addEventListener("dispose",m));let g=E.program;n.updateUBOMapping(C,g);let v=e.render.frame;s[C.id]!==v&&(f(C),s[C.id]=v)}function u(C){let E=h();C.__bindingPointIndex=E;let _=i.createBuffer(),g=C.__size,v=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,g,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,_),_}function h(){for(let C=0;C<a;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(C){let E=r[C.id],_=C.uniforms,g=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let v=0,y=_.length;v<y;v++){let R=Array.isArray(_[v])?_[v]:[_[v]];for(let w=0,b=R.length;w<b;w++){let L=R[w];if(d(L,v,w,g)===!0){let U=L.__offset,k=Array.isArray(L.value)?L.value:[L.value],G=0;for(let $=0;$<k.length;$++){let J=k[$],ie=S(J);typeof J=="number"||typeof J=="boolean"?(L.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,U+G,L.__data)):J.isMatrix3?(L.__data[0]=J.elements[0],L.__data[1]=J.elements[1],L.__data[2]=J.elements[2],L.__data[3]=0,L.__data[4]=J.elements[3],L.__data[5]=J.elements[4],L.__data[6]=J.elements[5],L.__data[7]=0,L.__data[8]=J.elements[6],L.__data[9]=J.elements[7],L.__data[10]=J.elements[8],L.__data[11]=0):(J.toArray(L.__data,G),G+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(C,E,_,g){let v=C.value,y=E+"_"+_;if(g[y]===void 0)return typeof v=="number"||typeof v=="boolean"?g[y]=v:g[y]=v.clone(),!0;{let R=g[y];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return g[y]=v,!0}else if(R.equals(v)===!1)return R.copy(v),!0}return!1}function x(C){let E=C.uniforms,_=0,g=16;for(let y=0,R=E.length;y<R;y++){let w=Array.isArray(E[y])?E[y]:[E[y]];for(let b=0,L=w.length;b<L;b++){let U=w[b],k=Array.isArray(U.value)?U.value:[U.value];for(let G=0,$=k.length;G<$;G++){let J=k[G],ie=S(J),W=_%g,se=W%ie.boundary,j=W+se;_+=se,j!==0&&g-j<ie.storage&&(_+=g-j),U.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=ie.storage}}}let v=_%g;return v>0&&(_+=g-v),C.__size=_,C.__cache={},this}function S(C){let E={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(E.boundary=4,E.storage=4):C.isVector2?(E.boundary=8,E.storage=8):C.isVector3||C.isColor?(E.boundary=16,E.storage=12):C.isVector4?(E.boundary=16,E.storage=16):C.isMatrix3?(E.boundary=48,E.storage=48):C.isMatrix4?(E.boundary=64,E.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),E}function m(C){let E=C.target;E.removeEventListener("dispose",m);let _=o.indexOf(E.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function p(){for(let C in r)i.deleteBuffer(r[C]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var Fi=class{constructor(e={}){let{canvas:t=Au(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),S=new Int32Array(4),m=null,p=null,C=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,g=!1;this._outputColorSpace=bt;let v=0,y=0,R=null,w=-1,b=null,L=new st,U=new st,k=null,G=new ke(0),$=0,J=t.width,ie=t.height,W=1,se=null,j=null,me=new st(0,0,J,ie),ve=new st(0,0,J,ie),Xe=!1,oe=new Ri,I=!1,F=!1,z=new je,B=new D,Q=new st,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function fe(){return R===null?W:1}let P=n;function ue(T,V){return t.getContext(T,V)}try{let T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",he,!1),P===null){let V="webgl2";if(P=ue(V,T),P===null)throw ue(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ae,le,ge,ze,ne,we,et,Ae,A,M,N,X,te,K,Ee,de,Re,Te,ce,be,Oe,Ue,Se,qe;function O(){ae=new E0(P),ae.init(),Ue=new sx(P,ae),le=new S0(P,ae,e,Ue),ge=new ix(P,ae),le.reversedDepthBuffer&&f&&ge.buffers.depth.setReversed(!0),ze=new I0(P),ne=new Wg,we=new rx(P,ae,ge,ne,le,Ue,ze),et=new b0(_),Ae=new C0(_),A=new Nh(P),Se=new y0(P,A),M=new R0(P,A,ze,Se),N=new D0(P,M,A,ze),ce=new L0(P,le,we),de=new M0(ne),X=new Gg(_,et,Ae,ae,le,Se,de),te=new cx(_,ne),K=new qg,Ee=new jg(ae),Te=new _0(_,et,Ae,ge,N,d,l),Re=new tx(_,N,le),qe=new fx(P,ze,le,ge),be=new v0(P,ae,ze),Oe=new P0(P,ae,ze),ze.programs=X.programs,_.capabilities=le,_.extensions=ae,_.properties=ne,_.renderLists=K,_.shadowMap=Re,_.state=ge,_.info=ze}O();let xe=new Fc(_,P);this.xr=xe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=ae.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ae.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(J,ie,!1))},this.getSize=function(T){return T.set(J,ie)},this.setSize=function(T,V,Y=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=T,ie=V,t.width=Math.floor(T*W),t.height=Math.floor(V*W),Y===!0&&(t.style.width=T+"px",t.style.height=V+"px"),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(J*W,ie*W).floor()},this.setDrawingBufferSize=function(T,V,Y){J=T,ie=V,W=Y,t.width=Math.floor(T*Y),t.height=Math.floor(V*Y),this.setViewport(0,0,T,V)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(me)},this.setViewport=function(T,V,Y,Z){T.isVector4?me.set(T.x,T.y,T.z,T.w):me.set(T,V,Y,Z),ge.viewport(L.copy(me).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(ve)},this.setScissor=function(T,V,Y,Z){T.isVector4?ve.set(T.x,T.y,T.z,T.w):ve.set(T,V,Y,Z),ge.scissor(U.copy(ve).multiplyScalar(W).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(T){ge.setScissorTest(Xe=T)},this.setOpaqueSort=function(T){se=T},this.setTransparentSort=function(T){j=T},this.getClearColor=function(T){return T.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,Y=!0){let Z=0;if(T){let H=!1;if(R!==null){let pe=R.texture.format;H=pe===Ma||pe===Sa||pe===va}if(H){let pe=R.texture.type,Me=pe===In||pe===Di||pe===Gr||pe===Xr||pe===xa||pe===_a,Ie=Te.getClearColor(),Ce=Te.getClearAlpha(),Ne=Ie.r,Ve=Ie.g,Fe=Ie.b;Me?(x[0]=Ne,x[1]=Ve,x[2]=Fe,x[3]=Ce,P.clearBufferuiv(P.COLOR,0,x)):(S[0]=Ne,S[1]=Ve,S[2]=Fe,S[3]=Ce,P.clearBufferiv(P.COLOR,0,S))}else Z|=P.COLOR_BUFFER_BIT}V&&(Z|=P.DEPTH_BUFFER_BIT),Y&&(Z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Te.dispose(),K.dispose(),Ee.dispose(),ne.dispose(),et.dispose(),Ae.dispose(),N.dispose(),Se.dispose(),qe.dispose(),X.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Bn),xe.removeEventListener("sessionend",nf),Xi.stop()};function _e(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),g=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),g=!1;let T=ze.autoReset,V=Re.enabled,Y=Re.autoUpdate,Z=Re.needsUpdate,H=Re.type;O(),ze.autoReset=T,Re.enabled=V,Re.autoUpdate=Y,Re.needsUpdate=Z,Re.type=H}function he(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function re(T){let V=T.target;V.removeEventListener("dispose",re),De(V)}function De(T){We(T),ne.remove(T)}function We(T){let V=ne.get(T).programs;V!==void 0&&(V.forEach(function(Y){X.releaseProgram(Y)}),T.isShaderMaterial&&X.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,Y,Z,H,pe){V===null&&(V=q);let Me=H.isMesh&&H.matrixWorld.determinant()<0,Ie=bd(T,V,Y,Z,H);ge.setMaterial(Z,Me);let Ce=Y.index,Ne=1;if(Z.wireframe===!0){if(Ce=M.getWireframeAttribute(Y),Ce===void 0)return;Ne=2}let Ve=Y.drawRange,Fe=Y.attributes.position,Ke=Ve.start*Ne,ut=(Ve.start+Ve.count)*Ne;pe!==null&&(Ke=Math.max(Ke,pe.start*Ne),ut=Math.min(ut,(pe.start+pe.count)*Ne)),Ce!==null?(Ke=Math.max(Ke,0),ut=Math.min(ut,Ce.count)):Fe!=null&&(Ke=Math.max(Ke,0),ut=Math.min(ut,Fe.count));let vt=ut-Ke;if(vt<0||vt===1/0)return;Se.setup(H,Z,Ie,Y,Ce);let mt,ht=be;if(Ce!==null&&(mt=A.get(Ce),ht=Oe,ht.setIndex(mt)),H.isMesh)Z.wireframe===!0?(ge.setLineWidth(Z.wireframeLinewidth*fe()),ht.setMode(P.LINES)):ht.setMode(P.TRIANGLES);else if(H.isLine){let Be=Z.linewidth;Be===void 0&&(Be=1),ge.setLineWidth(Be*fe()),H.isLineSegments?ht.setMode(P.LINES):H.isLineLoop?ht.setMode(P.LINE_LOOP):ht.setMode(P.LINE_STRIP)}else H.isPoints?ht.setMode(P.POINTS):H.isSprite&&ht.setMode(P.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))ht.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Be=H._multiDrawStarts,xt=H._multiDrawCounts,rt=H._multiDrawCount,jt=Ce?A.get(Ce).bytesPerElement:1,pr=ne.get(Z).currentProgram.getUniforms();for(let Qt=0;Qt<rt;Qt++)pr.setValue(P,"_gl_DrawID",Qt),ht.render(Be[Qt]/jt,xt[Qt])}else if(H.isInstancedMesh)ht.renderInstances(Ke,vt,H.count);else if(Y.isInstancedBufferGeometry){let Be=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,xt=Math.min(Y.instanceCount,Be);ht.renderInstances(Ke,vt,xt)}else ht.render(Ke,vt)};function pt(T,V,Y){T.transparent===!0&&T.side===hn&&T.forceSinglePass===!1?(T.side=Lt,T.needsUpdate=!0,no(T,V,Y),T.side=ti,T.needsUpdate=!0,no(T,V,Y),T.side=hn):no(T,V,Y)}this.compile=function(T,V,Y=null){Y===null&&(Y=T),p=Ee.get(Y),p.init(V),E.push(p),Y.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),T!==Y&&T.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let Z=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let pe=H.material;if(pe)if(Array.isArray(pe))for(let Me=0;Me<pe.length;Me++){let Ie=pe[Me];pt(Ie,Y,H),Z.add(Ie)}else pt(pe,Y,H),Z.add(pe)}),p=E.pop(),Z},this.compileAsync=function(T,V,Y=null){let Z=this.compile(T,V,Y);return new Promise(H=>{function pe(){if(Z.forEach(function(Me){ne.get(Me).currentProgram.isReady()&&Z.delete(Me)}),Z.size===0){H(T);return}setTimeout(pe,10)}ae.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let lt=null;function Xn(T){lt&&lt(T)}function Bn(){Xi.stop()}function nf(){Xi.start()}let Xi=new Qu;Xi.setAnimationLoop(Xn),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(T){lt=T,xe.setAnimationLoop(T),T===null?Xi.stop():Xi.start()},xe.addEventListener("sessionstart",Bn),xe.addEventListener("sessionend",nf),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(g===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(V),V=xe.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,V,R),p=Ee.get(T,E.length),p.init(V),E.push(p),z.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),oe.setFromProjectionMatrix(z,An,V.reversedDepth),F=this.localClippingEnabled,I=de.init(this.clippingPlanes,F),m=K.get(T,C.length),m.init(),C.push(m),xe.enabled===!0&&xe.isPresenting===!0){let pe=_.xr.getDepthSensingMesh();pe!==null&&hl(pe,V,-1/0,_.sortObjects)}hl(T,V,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(se,j),ee=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,ee&&Te.addToRenderList(m,T),this.info.render.frame++,I===!0&&de.beginShadows();let Y=p.state.shadowsArray;Re.render(Y,T,V),I===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,H=m.transmissive;if(p.setupLights(),V.isArrayCamera){let pe=V.cameras;if(H.length>0)for(let Me=0,Ie=pe.length;Me<Ie;Me++){let Ce=pe[Me];sf(Z,H,T,Ce)}ee&&Te.render(T);for(let Me=0,Ie=pe.length;Me<Ie;Me++){let Ce=pe[Me];rf(m,T,Ce,Ce.viewport)}}else H.length>0&&sf(Z,H,T,V),ee&&Te.render(T),rf(m,T,V);R!==null&&y===0&&(we.updateMultisampleRenderTarget(R),we.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(_,T,V),Se.resetDefaultState(),w=-1,b=null,E.pop(),E.length>0?(p=E[E.length-1],I===!0&&de.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,C.pop(),C.length>0?m=C[C.length-1]:m=null};function hl(T,V,Y,Z){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||oe.intersectsSprite(T)){Z&&Q.setFromMatrixPosition(T.matrixWorld).applyMatrix4(z);let Me=N.update(T),Ie=T.material;Ie.visible&&m.push(T,Me,Ie,Y,Q.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||oe.intersectsObject(T))){let Me=N.update(T),Ie=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Q.copy(T.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Q.copy(Me.boundingSphere.center)),Q.applyMatrix4(T.matrixWorld).applyMatrix4(z)),Array.isArray(Ie)){let Ce=Me.groups;for(let Ne=0,Ve=Ce.length;Ne<Ve;Ne++){let Fe=Ce[Ne],Ke=Ie[Fe.materialIndex];Ke&&Ke.visible&&m.push(T,Me,Ke,Y,Q.z,Fe)}}else Ie.visible&&m.push(T,Me,Ie,Y,Q.z,null)}}let pe=T.children;for(let Me=0,Ie=pe.length;Me<Ie;Me++)hl(pe[Me],V,Y,Z)}function rf(T,V,Y,Z){let H=T.opaque,pe=T.transmissive,Me=T.transparent;p.setupLightsView(Y),I===!0&&de.setGlobalState(_.clippingPlanes,Y),Z&&ge.viewport(L.copy(Z)),H.length>0&&to(H,V,Y),pe.length>0&&to(pe,V,Y),Me.length>0&&to(Me,V,Y),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function sf(T,V,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new On(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Wr:In,minFilter:Li,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let pe=p.state.transmissionRenderTarget[Z.id],Me=Z.viewport||L;pe.setSize(Me.z*_.transmissionResolutionScale,Me.w*_.transmissionResolutionScale);let Ie=_.getRenderTarget(),Ce=_.getActiveCubeFace(),Ne=_.getActiveMipmapLevel();_.setRenderTarget(pe),_.getClearColor(G),$=_.getClearAlpha(),$<1&&_.setClearColor(16777215,.5),_.clear(),ee&&Te.render(Y);let Ve=_.toneMapping;_.toneMapping=ui;let Fe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),I===!0&&de.setGlobalState(_.clippingPlanes,Z),to(T,Y,Z),we.updateMultisampleRenderTarget(pe),we.updateRenderTargetMipmap(pe),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let ut=0,vt=V.length;ut<vt;ut++){let mt=V[ut],ht=mt.object,Be=mt.geometry,xt=mt.material,rt=mt.group;if(xt.side===hn&&ht.layers.test(Z.layers)){let jt=xt.side;xt.side=Lt,xt.needsUpdate=!0,of(ht,Y,Z,Be,xt,rt),xt.side=jt,xt.needsUpdate=!0,Ke=!0}}Ke===!0&&(we.updateMultisampleRenderTarget(pe),we.updateRenderTargetMipmap(pe))}_.setRenderTarget(Ie,Ce,Ne),_.setClearColor(G,$),Fe!==void 0&&(Z.viewport=Fe),_.toneMapping=Ve}function to(T,V,Y){let Z=V.isScene===!0?V.overrideMaterial:null;for(let H=0,pe=T.length;H<pe;H++){let Me=T[H],Ie=Me.object,Ce=Me.geometry,Ne=Me.group,Ve=Me.material;Ve.allowOverride===!0&&Z!==null&&(Ve=Z),Ie.layers.test(Y.layers)&&of(Ie,V,Y,Ce,Ve,Ne)}}function of(T,V,Y,Z,H,pe){T.onBeforeRender(_,V,Y,Z,H,pe),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(_,V,Y,Z,T,pe),H.transparent===!0&&H.side===hn&&H.forceSinglePass===!1?(H.side=Lt,H.needsUpdate=!0,_.renderBufferDirect(Y,V,Z,H,T,pe),H.side=ti,H.needsUpdate=!0,_.renderBufferDirect(Y,V,Z,H,T,pe),H.side=hn):_.renderBufferDirect(Y,V,Z,H,T,pe),T.onAfterRender(_,V,Y,Z,H,pe)}function no(T,V,Y){V.isScene!==!0&&(V=q);let Z=ne.get(T),H=p.state.lights,pe=p.state.shadowsArray,Me=H.state.version,Ie=X.getParameters(T,H.state,pe,V,Y),Ce=X.getProgramCacheKey(Ie),Ne=Z.programs;Z.environment=T.isMeshStandardMaterial?V.environment:null,Z.fog=V.fog,Z.envMap=(T.isMeshStandardMaterial?Ae:et).get(T.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,Ne===void 0&&(T.addEventListener("dispose",re),Ne=new Map,Z.programs=Ne);let Ve=Ne.get(Ce);if(Ve!==void 0){if(Z.currentProgram===Ve&&Z.lightsStateVersion===Me)return lf(T,Ie),Ve}else Ie.uniforms=X.getUniforms(T),T.onBeforeCompile(Ie,_),Ve=X.acquireProgram(Ie,Ce),Ne.set(Ce,Ve),Z.uniforms=Ie.uniforms;let Fe=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Fe.clippingPlanes=de.uniform),lf(T,Ie),Z.needsLights=Ad(T),Z.lightsStateVersion=Me,Z.needsLights&&(Fe.ambientLightColor.value=H.state.ambient,Fe.lightProbe.value=H.state.probe,Fe.directionalLights.value=H.state.directional,Fe.directionalLightShadows.value=H.state.directionalShadow,Fe.spotLights.value=H.state.spot,Fe.spotLightShadows.value=H.state.spotShadow,Fe.rectAreaLights.value=H.state.rectArea,Fe.ltc_1.value=H.state.rectAreaLTC1,Fe.ltc_2.value=H.state.rectAreaLTC2,Fe.pointLights.value=H.state.point,Fe.pointLightShadows.value=H.state.pointShadow,Fe.hemisphereLights.value=H.state.hemi,Fe.directionalShadowMap.value=H.state.directionalShadowMap,Fe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Fe.spotShadowMap.value=H.state.spotShadowMap,Fe.spotLightMatrix.value=H.state.spotLightMatrix,Fe.spotLightMap.value=H.state.spotLightMap,Fe.pointShadowMap.value=H.state.pointShadowMap,Fe.pointShadowMatrix.value=H.state.pointShadowMatrix),Z.currentProgram=Ve,Z.uniformsList=null,Ve}function af(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=Jr.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function lf(T,V){let Y=ne.get(T);Y.outputColorSpace=V.outputColorSpace,Y.batching=V.batching,Y.batchingColor=V.batchingColor,Y.instancing=V.instancing,Y.instancingColor=V.instancingColor,Y.instancingMorph=V.instancingMorph,Y.skinning=V.skinning,Y.morphTargets=V.morphTargets,Y.morphNormals=V.morphNormals,Y.morphColors=V.morphColors,Y.morphTargetsCount=V.morphTargetsCount,Y.numClippingPlanes=V.numClippingPlanes,Y.numIntersection=V.numClipIntersection,Y.vertexAlphas=V.vertexAlphas,Y.vertexTangents=V.vertexTangents,Y.toneMapping=V.toneMapping}function bd(T,V,Y,Z,H){V.isScene!==!0&&(V=q),we.resetTextureUnits();let pe=V.fog,Me=Z.isMeshStandardMaterial?V.environment:null,Ie=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:er,Ce=(Z.isMeshStandardMaterial?Ae:et).get(Z.envMap||Me),Ne=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ve=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Fe=!!Y.morphAttributes.position,Ke=!!Y.morphAttributes.normal,ut=!!Y.morphAttributes.color,vt=ui;Z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(vt=_.toneMapping);let mt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ht=mt!==void 0?mt.length:0,Be=ne.get(Z),xt=p.state.lights;if(I===!0&&(F===!0||T!==b)){let Vt=T===b&&Z.id===w;de.setState(Z,T,Vt)}let rt=!1;Z.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==xt.state.version||Be.outputColorSpace!==Ie||H.isBatchedMesh&&Be.batching===!1||!H.isBatchedMesh&&Be.batching===!0||H.isBatchedMesh&&Be.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Be.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Be.instancing===!1||!H.isInstancedMesh&&Be.instancing===!0||H.isSkinnedMesh&&Be.skinning===!1||!H.isSkinnedMesh&&Be.skinning===!0||H.isInstancedMesh&&Be.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Be.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Be.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Be.instancingMorph===!1&&H.morphTexture!==null||Be.envMap!==Ce||Z.fog===!0&&Be.fog!==pe||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==de.numPlanes||Be.numIntersection!==de.numIntersection)||Be.vertexAlphas!==Ne||Be.vertexTangents!==Ve||Be.morphTargets!==Fe||Be.morphNormals!==Ke||Be.morphColors!==ut||Be.toneMapping!==vt||Be.morphTargetsCount!==ht)&&(rt=!0):(rt=!0,Be.__version=Z.version);let jt=Be.currentProgram;rt===!0&&(jt=no(Z,V,H));let pr=!1,Qt=!1,os=!1,_t=jt.getUniforms(),an=Be.uniforms;if(ge.useProgram(jt.program)&&(pr=!0,Qt=!0,os=!0),Z.id!==w&&(w=Z.id,Qt=!0),pr||b!==T){ge.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),_t.setValue(P,"projectionMatrix",T.projectionMatrix),_t.setValue(P,"viewMatrix",T.matrixWorldInverse);let Yt=_t.map.cameraPosition;Yt!==void 0&&Yt.setValue(P,B.setFromMatrixPosition(T.matrixWorld)),le.logarithmicDepthBuffer&&_t.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&_t.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,Qt=!0,os=!0)}if(H.isSkinnedMesh){_t.setOptional(P,H,"bindMatrix"),_t.setOptional(P,H,"bindMatrixInverse");let Vt=H.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),_t.setValue(P,"boneTexture",Vt.boneTexture,we))}H.isBatchedMesh&&(_t.setOptional(P,H,"batchingTexture"),_t.setValue(P,"batchingTexture",H._matricesTexture,we),_t.setOptional(P,H,"batchingIdTexture"),_t.setValue(P,"batchingIdTexture",H._indirectTexture,we),_t.setOptional(P,H,"batchingColorTexture"),H._colorsTexture!==null&&_t.setValue(P,"batchingColorTexture",H._colorsTexture,we));let ln=Y.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&ce.update(H,Y,jt),(Qt||Be.receiveShadow!==H.receiveShadow)&&(Be.receiveShadow=H.receiveShadow,_t.setValue(P,"receiveShadow",H.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(an.envMap.value=Ce,an.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&V.environment!==null&&(an.envMapIntensity.value=V.environmentIntensity),Qt&&(_t.setValue(P,"toneMappingExposure",_.toneMappingExposure),Be.needsLights&&wd(an,os),pe&&Z.fog===!0&&te.refreshFogUniforms(an,pe),te.refreshMaterialUniforms(an,Z,W,ie,p.state.transmissionRenderTarget[T.id]),Jr.upload(P,af(Be),an,we)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Jr.upload(P,af(Be),an,we),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&_t.setValue(P,"center",H.center),_t.setValue(P,"modelViewMatrix",H.modelViewMatrix),_t.setValue(P,"normalMatrix",H.normalMatrix),_t.setValue(P,"modelMatrix",H.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Vt=Z.uniformsGroups;for(let Yt=0,pl=Vt.length;Yt<pl;Yt++){let qi=Vt[Yt];qe.update(qi,jt),qe.bind(qi,jt)}}return jt}function wd(T,V){T.ambientLightColor.needsUpdate=V,T.lightProbe.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function Ad(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,V,Y){let Z=ne.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ne.get(T.texture).__webglTexture=V,ne.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){let Y=ne.get(T);Y.__webglFramebuffer=V,Y.__useDefaultFramebuffer=V===void 0};let Td=P.createFramebuffer();this.setRenderTarget=function(T,V=0,Y=0){R=T,v=V,y=Y;let Z=!0,H=null,pe=!1,Me=!1;if(T){let Ce=ne.get(T);if(Ce.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(P.FRAMEBUFFER,null),Z=!1;else if(Ce.__webglFramebuffer===void 0)we.setupRenderTarget(T);else if(Ce.__hasExternalTextures)we.rebindTextures(T,ne.get(T.texture).__webglTexture,ne.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Fe=T.depthTexture;if(Ce.__boundDepthTexture!==Fe){if(Fe!==null&&ne.has(Fe)&&(T.width!==Fe.image.width||T.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");we.setupDepthRenderbuffer(T)}}let Ne=T.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Me=!0);let Ve=ne.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ve[V])?H=Ve[V][Y]:H=Ve[V],pe=!0):T.samples>0&&we.useMultisampledRTT(T)===!1?H=ne.get(T).__webglMultisampledFramebuffer:Array.isArray(Ve)?H=Ve[Y]:H=Ve,L.copy(T.viewport),U.copy(T.scissor),k=T.scissorTest}else L.copy(me).multiplyScalar(W).floor(),U.copy(ve).multiplyScalar(W).floor(),k=Xe;if(Y!==0&&(H=Td),ge.bindFramebuffer(P.FRAMEBUFFER,H)&&Z&&ge.drawBuffers(T,H),ge.viewport(L),ge.scissor(U),ge.setScissorTest(k),pe){let Ce=ne.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ce.__webglTexture,Y)}else if(Me){let Ce=V;for(let Ne=0;Ne<T.textures.length;Ne++){let Ve=ne.get(T.textures[Ne]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ne,Ve.__webglTexture,Y,Ce)}}else if(T!==null&&Y!==0){let Ce=ne.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ce.__webglTexture,Y)}w=-1},this.readRenderTargetPixels=function(T,V,Y,Z,H,pe,Me,Ie=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(Ce=Ce[Me]),Ce){ge.bindFramebuffer(P.FRAMEBUFFER,Ce);try{let Ne=T.textures[Ie],Ve=Ne.format,Fe=Ne.type;if(!le.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-Z&&Y>=0&&Y<=T.height-H&&(T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ie),P.readPixels(V,Y,Z,H,Ue.convert(Ve),Ue.convert(Fe),pe))}finally{let Ne=R!==null?ne.get(R).__webglFramebuffer:null;ge.bindFramebuffer(P.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(T,V,Y,Z,H,pe,Me,Ie=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(Ce=Ce[Me]),Ce)if(V>=0&&V<=T.width-Z&&Y>=0&&Y<=T.height-H){ge.bindFramebuffer(P.FRAMEBUFFER,Ce);let Ne=T.textures[Ie],Ve=Ne.format,Fe=Ne.type;if(!le.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ke),P.bufferData(P.PIXEL_PACK_BUFFER,pe.byteLength,P.STREAM_READ),T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ie),P.readPixels(V,Y,Z,H,Ue.convert(Ve),Ue.convert(Fe),0);let ut=R!==null?ne.get(R).__webglFramebuffer:null;ge.bindFramebuffer(P.FRAMEBUFFER,ut);let vt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Tu(P,vt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ke),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,pe),P.deleteBuffer(Ke),P.deleteSync(vt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,Y=0){let Z=Math.pow(2,-Y),H=Math.floor(T.image.width*Z),pe=Math.floor(T.image.height*Z),Me=V!==null?V.x:0,Ie=V!==null?V.y:0;we.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,Y,0,0,Me,Ie,H,pe),ge.unbindTexture()};let Cd=P.createFramebuffer(),Ed=P.createFramebuffer();this.copyTextureToTexture=function(T,V,Y=null,Z=null,H=0,pe=null){pe===null&&(H!==0?(Br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=H,H=0):pe=0);let Me,Ie,Ce,Ne,Ve,Fe,Ke,ut,vt,mt=T.isCompressedTexture?T.mipmaps[pe]:T.image;if(Y!==null)Me=Y.max.x-Y.min.x,Ie=Y.max.y-Y.min.y,Ce=Y.isBox3?Y.max.z-Y.min.z:1,Ne=Y.min.x,Ve=Y.min.y,Fe=Y.isBox3?Y.min.z:0;else{let ln=Math.pow(2,-H);Me=Math.floor(mt.width*ln),Ie=Math.floor(mt.height*ln),T.isDataArrayTexture?Ce=mt.depth:T.isData3DTexture?Ce=Math.floor(mt.depth*ln):Ce=1,Ne=0,Ve=0,Fe=0}Z!==null?(Ke=Z.x,ut=Z.y,vt=Z.z):(Ke=0,ut=0,vt=0);let ht=Ue.convert(V.format),Be=Ue.convert(V.type),xt;V.isData3DTexture?(we.setTexture3D(V,0),xt=P.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(we.setTexture2DArray(V,0),xt=P.TEXTURE_2D_ARRAY):(we.setTexture2D(V,0),xt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,V.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,V.unpackAlignment);let rt=P.getParameter(P.UNPACK_ROW_LENGTH),jt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),pr=P.getParameter(P.UNPACK_SKIP_PIXELS),Qt=P.getParameter(P.UNPACK_SKIP_ROWS),os=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,mt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,mt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ne),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ve),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Fe);let _t=T.isDataArrayTexture||T.isData3DTexture,an=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){let ln=ne.get(T),Vt=ne.get(V),Yt=ne.get(ln.__renderTarget),pl=ne.get(Vt.__renderTarget);ge.bindFramebuffer(P.READ_FRAMEBUFFER,Yt.__webglFramebuffer),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,pl.__webglFramebuffer);for(let qi=0;qi<Ce;qi++)_t&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ne.get(T).__webglTexture,H,Fe+qi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ne.get(V).__webglTexture,pe,vt+qi)),P.blitFramebuffer(Ne,Ve,Me,Ie,Ke,ut,Me,Ie,P.DEPTH_BUFFER_BIT,P.NEAREST);ge.bindFramebuffer(P.READ_FRAMEBUFFER,null),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||ne.has(T)){let ln=ne.get(T),Vt=ne.get(V);ge.bindFramebuffer(P.READ_FRAMEBUFFER,Cd),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ed);for(let Yt=0;Yt<Ce;Yt++)_t?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ln.__webglTexture,H,Fe+Yt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ln.__webglTexture,H),an?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Vt.__webglTexture,pe,vt+Yt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Vt.__webglTexture,pe),H!==0?P.blitFramebuffer(Ne,Ve,Me,Ie,Ke,ut,Me,Ie,P.COLOR_BUFFER_BIT,P.NEAREST):an?P.copyTexSubImage3D(xt,pe,Ke,ut,vt+Yt,Ne,Ve,Me,Ie):P.copyTexSubImage2D(xt,pe,Ke,ut,Ne,Ve,Me,Ie);ge.bindFramebuffer(P.READ_FRAMEBUFFER,null),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else an?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(xt,pe,Ke,ut,vt,Me,Ie,Ce,ht,Be,mt.data):V.isCompressedArrayTexture?P.compressedTexSubImage3D(xt,pe,Ke,ut,vt,Me,Ie,Ce,ht,mt.data):P.texSubImage3D(xt,pe,Ke,ut,vt,Me,Ie,Ce,ht,Be,mt):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,pe,Ke,ut,Me,Ie,ht,Be,mt.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,pe,Ke,ut,mt.width,mt.height,ht,mt.data):P.texSubImage2D(P.TEXTURE_2D,pe,Ke,ut,Me,Ie,ht,Be,mt);P.pixelStorei(P.UNPACK_ROW_LENGTH,rt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,jt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,pr),P.pixelStorei(P.UNPACK_SKIP_ROWS,Qt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,os),pe===0&&V.generateMipmaps&&P.generateMipmap(xt),ge.unbindTexture()},this.initRenderTarget=function(T){ne.get(T).__webglFramebuffer===void 0&&we.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?we.setTextureCube(T,0):T.isData3DTexture?we.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?we.setTexture2DArray(T,0):we.setTexture2D(T,0),ge.unbindTexture()},this.resetState=function(){v=0,y=0,R=null,ge.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var il=class extends Rn{constructor(){super();let e=new Bt;e.deleteAttribute("uv");let t=new Nt({side:Lt}),n=new Nt,r=new Ns(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new ot(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Rs(e,n,6),a=new Ct;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new ot(e,Qr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ot(e,Qr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new ot(e,Qr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new ot(e,Qr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new ot(e,Qr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new ot(e,Qr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Qr(i){return new Fs({color:0,emissive:16777215,emissiveIntensity:i})}var Nc=new WeakMap;function es(i,e,t=.44){if(e?.isWebGLRenderer){if(!Nc.has(e)){let n=new il,r=new Kr(e),s=r.fromScene(n,.035);Nc.set(e,s),n.dispose(),r.dispose()}i.environment=Nc.get(e).texture,i.environmentIntensity=t}}function ts(i,e){let t=new dn(1,1,9,5),n=t.attributes.position;for(let r=0;r<n.count;r++){let s=n.getX(r)+.5,o=n.getY(r),a=e+.64*s*s+o*(.42+.21*s),l=i*(.19+.71*s-.17*s**5*o*o);n.setXYZ(r,l*Math.cos(a),l*Math.sin(a),i*((.2-.079*s)*o+.09*(.25-o*o)))}return t.computeVertexNormals(),t}function rl(i,e,t){if(typeof document>"u")return;let n=document.createElement("canvas");n.width=i,n.height=e;let r=n.getContext("2d");if(!r)return;t(r);let s=new si(n);return s.colorSpace=bt,s.anisotropy=4,s}function Gn(i,e,t,n,r,s,o,a="#e6ebec"){let l=rl(512,96,u=>{u.fillStyle=a,u.font="bold 78px monospace",u.textAlign="center",u.fillText(e,256,75,502)});if(!l)return;let c=new ot(new dn(s,o),new Cn({map:l,transparent:!0,depthWrite:!1}));return c.position.set(t,n,r),i.add(c),c}function Bi(){let i=rl(1024,1024,e=>{e.fillStyle="#20272b",e.fillRect(0,0,1024,1024),e.strokeStyle="#788282",e.lineWidth=2,e.strokeRect(9,9,1006,1006);for(let t=0;t<26;t++){e.save(),e.translate(20+t*233%975,10+t*127%996),e.rotate(t%4*Math.PI/2);for(let n=0;n<9;n++){let r=n*6,s=60+t*31%137;e.strokeStyle=n%3?"#424b50":"#384344",e.lineWidth=2.2,e.beginPath(),e.moveTo(0,r),e.lineTo(s-n*2,r),e.lineTo(s+59-n*2,r+59),e.lineTo(s+124,r+59),e.stroke(),e.fillStyle="#99875f",e.fillRect(s+124,r+57,4,4)}e.restore()}for(let t=0;t<104;t++){let n=23+t*223%946,r=41+t*277%917;e.fillStyle="#a5b0b5",e.font="9px monospace",e.fillText("R"+(17+t),n,r-4);for(let s=0;s<t%6+1;s++){let o=n+s*9;e.fillStyle="#9d9a8a",e.fillRect(o,r,5,12),e.fillStyle=t%2?"#0e1010":"#63544c",e.fillRect(o,r+3,5,6)}}for(let t=0;t<84;t++)for(let n of[18,999])e.fillStyle="#aba692",e.fillRect(13+t*12,n,6,5)});return new Nt({color:i?16777215:2238765,map:i||null,metalness:.28,roughness:.46})}function Wn(){let i=rl(512,256,e=>{e.fillStyle="#3e4246",e.fillRect(0,0,512,256);for(let t=0;t<18;t++)for(let n=0;n<28;n++){let r=(n+.5*(t%2))*19,s=t*16;e.beginPath();for(let o=0;o<6;o++)e.lineTo(r+8*Math.sin(o*Math.PI/3),s+8*Math.cos(o*Math.PI/3));e.closePath(),e.fillStyle="#090a0b",e.fill(),e.strokeStyle="#67696b",e.lineWidth=.8,e.stroke()}});return new Nt({color:i?16777215:2171429,map:i||null,roughness:.56,metalness:.52})}function rd(i){let e=rl(768,768,t=>{t.fillStyle=i?"#514f4b":"#292723",t.fillRect(0,0,768,768);for(let n=0;n<42;n++)for(let r=0;r<42;r++){if(r>=13&&r<29&&n>=13&&n<29)continue;let s=15+18*r,o=15+18*n;i?(t.fillStyle="#aba180",t.fillRect(s-6,o-6,12,12),t.fillStyle="#0f1012",t.fillRect(s-5,o-5,10,10)):(t.fillStyle="#956438",t.fillRect(s-6,o-6,13,12),t.fillStyle="#efc981",t.fillRect(s-5,o-4,10,7),t.fillStyle="#fff2be",t.fillRect(s-3,o-4,6,3))}});return new Nt({color:e?16777215:12953199,map:e||null,roughness:.36,metalness:.68})}var Xs=new D;function mn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Xs.copy(e),Xs[n]=0,Xs.normalize();let c=.5*o/(o+a),u=1-Xs.angleTo(i)/l;return Math.sign(Xs[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Ni=class i extends Bt{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new D,c=new D,u=new D(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,x=h.length/6,S=new D,m=.5/o;for(let p=0,C=0;p<h.length;p+=3,C+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*s,h[p+1]=u.y*Math.sign(l.y)+c.y*s,h[p+2]=u.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/x)){case 0:S.set(1,0,0),d[C+0]=mn(S,c,"z","y",s,n),d[C+1]=1-mn(S,c,"y","z",s,t);break;case 1:S.set(-1,0,0),d[C+0]=1-mn(S,c,"z","y",s,n),d[C+1]=1-mn(S,c,"y","z",s,t);break;case 2:S.set(0,1,0),d[C+0]=1-mn(S,c,"x","z",s,e),d[C+1]=mn(S,c,"z","x",s,n);break;case 3:S.set(0,-1,0),d[C+0]=1-mn(S,c,"x","z",s,e),d[C+1]=1-mn(S,c,"z","x",s,n);break;case 4:S.set(0,0,1),d[C+0]=1-mn(S,c,"x","y",s,e),d[C+1]=1-mn(S,c,"y","x",s,t);break;case 5:S.set(0,0,-1),d[C+0]=mn(S,c,"x","y",s,e),d[C+1]=1-mn(S,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Oc=class{constructor(){this.id=0,this.object=null,this.z=0,this.renderOrder=0}},qs=class{constructor(){this.id=0,this.v1=new Oi,this.v2=new Oi,this.v3=new Oi,this.normalModel=new D,this.vertexNormalsModel=[new D,new D,new D],this.vertexNormalsLength=0,this.color=new ke,this.material=null,this.uvs=[new Le,new Le,new Le],this.z=0,this.renderOrder=0}},Oi=class{constructor(){this.position=new D,this.positionWorld=new D,this.positionScreen=new st,this.visible=!0}copy(e){this.positionWorld.copy(e.positionWorld),this.positionScreen.copy(e.positionScreen)}},$s=class{constructor(){this.id=0,this.v1=new Oi,this.v2=new Oi,this.vertexColors=[new ke,new ke],this.material=null,this.z=0,this.renderOrder=0}},Ys=class{constructor(){this.id=0,this.object=null,this.x=0,this.y=0,this.z=0,this.rotation=0,this.scale=new Le,this.material=null,this.renderOrder=0}},sl=class{constructor(){let e,t,n=0,r,s,o=0,a,l,c=0,u,h,f=0,d,x,S=0,m,p={objects:[],lights:[],elements:[]},C=new D,E=new st,_=new wt(new D(-1,-1,-1),new D(1,1,1)),g=new wt,v=new Array(3),y=new je,R=new je,w=new je,b=new Ri,L=[],U=[],k=[],G=[],$=[];function J(){let B=[],Q=[],q=[],ee=null,fe=new He;function P(A){ee=A,fe.getNormalMatrix(ee.matrixWorld),B.length=0,Q.length=0,q.length=0}function ue(A){let M=A.position,N=A.positionWorld,X=A.positionScreen;N.copy(M).applyMatrix4(m),X.copy(N).applyMatrix4(R);let te=1/X.w;X.x*=te,X.y*=te,X.z*=te,A.visible=X.x>=-1&&X.x<=1&&X.y>=-1&&X.y<=1&&X.z>=-1&&X.z<=1}function ae(A,M,N){r=ve(),r.position.set(A,M,N),ue(r)}function le(A,M,N){B.push(A,M,N)}function ge(A,M,N){Q.push(A,M,N)}function ze(A,M){q.push(A,M)}function ne(A,M,N){return A.visible===!0||M.visible===!0||N.visible===!0?!0:(v[0]=A.positionScreen,v[1]=M.positionScreen,v[2]=N.positionScreen,_.intersectsBox(g.setFromPoints(v)))}function we(A,M,N){return(N.positionScreen.x-A.positionScreen.x)*(M.positionScreen.y-A.positionScreen.y)-(N.positionScreen.y-A.positionScreen.y)*(M.positionScreen.x-A.positionScreen.x)<0}function et(A,M){let N=U[A],X=U[M];N.positionScreen.copy(N.position).applyMatrix4(w),X.positionScreen.copy(X.position).applyMatrix4(w),z(N.positionScreen,X.positionScreen)===!0&&(N.positionScreen.multiplyScalar(1/N.positionScreen.w),X.positionScreen.multiplyScalar(1/X.positionScreen.w),u=oe(),u.id=ee.id,u.v1.copy(N),u.v2.copy(X),u.z=Math.max(N.positionScreen.z,X.positionScreen.z),u.renderOrder=ee.renderOrder,u.material=ee.material,ee.material.vertexColors&&(u.vertexColors[0].fromArray(Q,A*3),u.vertexColors[1].fromArray(Q,M*3)),p.elements.push(u))}function Ae(A,M,N,X){let te=U[A],K=U[M],Ee=U[N];if(ne(te,K,Ee)!==!1&&(X.side===hn||we(te,K,Ee)===!0)){a=Xe(),a.id=ee.id,a.v1.copy(te),a.v2.copy(K),a.v3.copy(Ee),a.z=(te.positionScreen.z+K.positionScreen.z+Ee.positionScreen.z)/3,a.renderOrder=ee.renderOrder,C.subVectors(Ee.position,K.position),E.subVectors(te.position,K.position),C.cross(E),a.normalModel.copy(C),a.normalModel.applyMatrix3(fe).normalize();for(let de=0;de<3;de++){let Re=a.vertexNormalsModel[de];Re.fromArray(B,arguments[de]*3),Re.applyMatrix3(fe).normalize(),a.uvs[de].fromArray(q,arguments[de]*2)}a.vertexNormalsLength=3,a.material=X,X.vertexColors&&a.color.fromArray(Q,A*3),p.elements.push(a)}}return{setObject:P,projectVertex:ue,checkTriangleVisibility:ne,checkBackfaceCulling:we,pushVertex:ae,pushNormal:le,pushColor:ge,pushUv:ze,pushLine:et,pushTriangle:Ae}}let ie=new J;function W(B){if(B.visible===!1)return;if(B.isLight)p.lights.push(B);else if(B.isMesh||B.isLine||B.isPoints){if(B.material.visible===!1||B.frustumCulled===!0&&b.intersectsObject(B)===!1)return;se(B)}else if(B.isSprite){if(B.material.visible===!1||B.frustumCulled===!0&&b.intersectsSprite(B)===!1)return;se(B)}let Q=B.children;for(let q=0,ee=Q.length;q<ee;q++)W(Q[q])}function se(B){e=me(),e.id=B.id,e.object=B,C.setFromMatrixPosition(B.matrixWorld),C.applyMatrix4(R),e.z=C.z,e.renderOrder=B.renderOrder,p.objects.push(e)}this.projectScene=function(B,Q,q,ee){l=0,h=0,x=0,p.elements.length=0,B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),y.copy(Q.matrixWorldInverse),R.multiplyMatrices(Q.projectionMatrix,y),b.setFromProjectionMatrix(R),t=0,p.objects.length=0,p.lights.length=0,W(B),q===!0&&p.objects.sort(F);let fe=p.objects;for(let P=0,ue=fe.length;P<ue;P++){let ae=fe[P].object,le=ae.geometry;if(ie.setObject(ae),m=ae.matrixWorld,s=0,ae.isMesh){let ge=ae.material,ze=Array.isArray(ge),ne=le.attributes,we=le.groups;if(ne.position===void 0)continue;let et=ne.position.array;for(let Ae=0,A=et.length;Ae<A;Ae+=3){let M=et[Ae],N=et[Ae+1],X=et[Ae+2],te=le.morphAttributes.position;if(te!==void 0){let K=le.morphTargetsRelative,Ee=ae.morphTargetInfluences;for(let de=0,Re=te.length;de<Re;de++){let Te=Ee[de];if(Te===0)continue;let ce=te[de];K?(M+=ce.getX(Ae/3)*Te,N+=ce.getY(Ae/3)*Te,X+=ce.getZ(Ae/3)*Te):(M+=(ce.getX(Ae/3)-et[Ae])*Te,N+=(ce.getY(Ae/3)-et[Ae+1])*Te,X+=(ce.getZ(Ae/3)-et[Ae+2])*Te)}}ie.pushVertex(M,N,X)}if(ne.normal!==void 0){let Ae=ne.normal.array;for(let A=0,M=Ae.length;A<M;A+=3)ie.pushNormal(Ae[A],Ae[A+1],Ae[A+2])}if(ne.color!==void 0){let Ae=ne.color.array;for(let A=0,M=Ae.length;A<M;A+=3)ie.pushColor(Ae[A],Ae[A+1],Ae[A+2])}if(ne.uv!==void 0){let Ae=ne.uv.array;for(let A=0,M=Ae.length;A<M;A+=2)ie.pushUv(Ae[A],Ae[A+1])}if(le.index!==null){let Ae=le.index.array;if(we.length>0)for(let A=0;A<we.length;A++){let M=we[A];if(ge=ze===!0?ae.material[M.materialIndex]:ae.material,ge!==void 0)for(let N=M.start,X=M.start+M.count;N<X;N+=3)ie.pushTriangle(Ae[N],Ae[N+1],Ae[N+2],ge)}else for(let A=0,M=Ae.length;A<M;A+=3)ie.pushTriangle(Ae[A],Ae[A+1],Ae[A+2],ge)}else if(we.length>0)for(let Ae=0;Ae<we.length;Ae++){let A=we[Ae];if(ge=ze===!0?ae.material[A.materialIndex]:ae.material,ge!==void 0)for(let M=A.start,N=A.start+A.count;M<N;M+=3)ie.pushTriangle(M,M+1,M+2,ge)}else for(let Ae=0,A=et.length/3;Ae<A;Ae+=3)ie.pushTriangle(Ae,Ae+1,Ae+2,ge)}else if(ae.isLine){w.multiplyMatrices(R,m);let ge=le.attributes;if(ge.position!==void 0){let ze=ge.position.array;for(let ne=0,we=ze.length;ne<we;ne+=3)ie.pushVertex(ze[ne],ze[ne+1],ze[ne+2]);if(ge.color!==void 0){let ne=ge.color.array;for(let we=0,et=ne.length;we<et;we+=3)ie.pushColor(ne[we],ne[we+1],ne[we+2])}if(le.index!==null){let ne=le.index.array;for(let we=0,et=ne.length;we<et;we+=2)ie.pushLine(ne[we],ne[we+1])}else{let ne=ae.isLineSegments?2:1;for(let we=0,et=ze.length/3-1;we<et;we+=ne)ie.pushLine(we,we+1)}}}else if(ae.isPoints){w.multiplyMatrices(R,m);let ge=le.attributes;if(ge.position!==void 0){let ze=ge.position.array;for(let ne=0,we=ze.length;ne<we;ne+=3)E.set(ze[ne],ze[ne+1],ze[ne+2],1),E.applyMatrix4(w),j(E,ae,Q)}}else ae.isSprite&&(ae.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,ae.matrixWorld),E.set(m.elements[12],m.elements[13],m.elements[14],1),E.applyMatrix4(R),j(E,ae,Q))}return ee===!0&&p.elements.sort(F),p};function j(B,Q,q){let ee=1/B.w;B.z*=ee,B.z>=-1&&B.z<=1&&(d=I(),d.id=Q.id,d.x=B.x*ee,d.y=B.y*ee,d.z=B.z,d.renderOrder=Q.renderOrder,d.object=Q,d.rotation=Q.rotation,d.scale.x=Q.scale.x*Math.abs(d.x-(B.x+q.projectionMatrix.elements[0])/(B.w+q.projectionMatrix.elements[12])),d.scale.y=Q.scale.y*Math.abs(d.y-(B.y+q.projectionMatrix.elements[5])/(B.w+q.projectionMatrix.elements[13])),d.material=Q.material,p.elements.push(d))}function me(){if(t===n){let B=new Oc;return L.push(B),n++,t++,B}return L[t++]}function ve(){if(s===o){let B=new Oi;return U.push(B),o++,s++,B}return U[s++]}function Xe(){if(l===c){let B=new qs;return k.push(B),c++,l++,B}return k[l++]}function oe(){if(h===f){let B=new $s;return G.push(B),f++,h++,B}return G[h++]}function I(){if(x===S){let B=new Ys;return $.push(B),S++,x++,B}return $[x++]}function F(B,Q){return B.renderOrder!==Q.renderOrder?B.renderOrder-Q.renderOrder:B.z!==Q.z?Q.z-B.z:B.id!==Q.id?B.id-Q.id:0}function z(B,Q){let q=0,ee=1,fe=B.z+B.w,P=Q.z+Q.w,ue=-B.z+B.w,ae=-Q.z+Q.w;return fe>=0&&P>=0&&ue>=0&&ae>=0?!0:fe<0&&P<0||ue<0&&ae<0?!1:(fe<0?q=Math.max(q,fe/(fe-P)):P<0&&(ee=Math.min(ee,fe/(fe-P))),ue<0?q=Math.max(q,ue/(ue-ae)):ae<0&&(ee=Math.min(ee,ue/(ue-ae))),ee<q?!1:(B.lerp(Q,q),Q.lerp(B,1-ee),!0))}}};var ol=class{constructor(){let e,t,n,r,s,o,a,l,c,u,h,f=0,d=null,x=1,S,m,p=this,C=new Hr,E=new Hr,_=new ke,g=new ke,v=new ke,y=new ke,R=new ke,w=new ke,b=new D,L=new D,U=new D,k=new He,G=new je,$=new je,J=[],ie=new sl,W=document.createElementNS("http://www.w3.org/2000/svg","svg");this.domElement=W,this.autoClear=!0,this.sortObjects=!0,this.sortElements=!0,this.overdraw=.5,this.outputColorSpace=bt,this.info={render:{vertices:0,faces:0}},this.setQuality=function(q){switch(q){case"high":x=1;break;case"low":x=0;break}},this.setClearColor=function(q){w.set(q)},this.setPixelRatio=function(){},this.setSize=function(q,ee){r=q,s=ee,o=r/2,a=s/2,W.setAttribute("viewBox",-o+" "+-a+" "+r+" "+s),W.setAttribute("width",r),W.setAttribute("height",s),C.min.set(-o,-a),C.max.set(o,a)},this.getSize=function(){return{width:r,height:s}},this.setPrecision=function(q){d=q};function se(){for(f=0;W.childNodes.length>0;)W.removeChild(W.childNodes[0])}function j(q){return d!==null?q.toFixed(d):q}this.clear=function(){se(),W.style.backgroundColor=w.getStyle(p.outputColorSpace)},this.render=function(q,ee){if(!(ee instanceof tr)){console.error("THREE.SVGRenderer.render: camera is not an instance of Camera.");return}let fe=q.background;fe&&fe.isColor?(se(),W.style.backgroundColor=fe.getStyle(p.outputColorSpace)):this.autoClear===!0&&this.clear(),p.info.render.vertices=0,p.info.render.faces=0,G.copy(ee.matrixWorldInverse),$.multiplyMatrices(ee.projectionMatrix,G),e=ie.projectScene(q,ee,this.sortObjects,this.sortElements),t=e.elements,n=e.lights,k.getNormalMatrix(ee.matrixWorldInverse),me(n),S="",m="";for(let P=0,ue=t.length;P<ue;P++){let ae=t[P],le=ae.material;if(!(le===void 0||le.opacity===0)){if(E.makeEmpty(),ae instanceof Ys)l=ae,l.x*=o,l.y*=-a,Xe(l,ae,le);else if(ae instanceof $s)l=ae.v1,c=ae.v2,l.positionScreen.x*=o,l.positionScreen.y*=-a,c.positionScreen.x*=o,c.positionScreen.y*=-a,E.setFromPoints([l.positionScreen,c.positionScreen]),C.intersectsBox(E)===!0&&oe(l,c,le);else if(ae instanceof qs){if(l=ae.v1,c=ae.v2,u=ae.v3,l.positionScreen.z<-1||l.positionScreen.z>1||c.positionScreen.z<-1||c.positionScreen.z>1||u.positionScreen.z<-1||u.positionScreen.z>1)continue;l.positionScreen.x*=o,l.positionScreen.y*=-a,c.positionScreen.x*=o,c.positionScreen.y*=-a,u.positionScreen.x*=o,u.positionScreen.y*=-a,this.overdraw>0&&(F(l.positionScreen,c.positionScreen,this.overdraw),F(c.positionScreen,u.positionScreen,this.overdraw),F(u.positionScreen,l.positionScreen,this.overdraw)),E.setFromPoints([l.positionScreen,c.positionScreen,u.positionScreen]),C.intersectsBox(E)===!0&&I(l,c,u,ae,le)}}}B(),q.traverseVisible(function(P){if(P.isSVGObject){if(b.setFromMatrixPosition(P.matrixWorld),b.applyMatrix4($),b.z<-1||b.z>1)return;let ue=b.x*o,ae=-b.y*a,le=P.node;le.setAttribute("transform","translate("+ue+","+ae+")"),W.appendChild(le)}})};function me(q){v.setRGB(0,0,0),y.setRGB(0,0,0),R.setRGB(0,0,0);for(let ee=0,fe=q.length;ee<fe;ee++){let P=q[ee],ue=P.color;P.isAmbientLight?(v.r+=ue.r,v.g+=ue.g,v.b+=ue.b):P.isDirectionalLight?(y.r+=ue.r,y.g+=ue.g,y.b+=ue.b):P.isPointLight&&(R.r+=ue.r,R.g+=ue.g,R.b+=ue.b)}}function ve(q,ee,fe,P){for(let ue=0,ae=q.length;ue<ae;ue++){let le=q[ue],ge=le.color;if(le.isDirectionalLight){let ze=b.setFromMatrixPosition(le.matrixWorld).normalize(),ne=fe.dot(ze);if(ne<=0)continue;ne*=le.intensity,P.r+=ge.r*ne,P.g+=ge.g*ne,P.b+=ge.b*ne}else if(le.isPointLight){let ze=b.setFromMatrixPosition(le.matrixWorld),ne=fe.dot(b.subVectors(ze,ee).normalize());if(ne<=0||(ne*=le.distance==0?1:1-Math.min(ee.distanceTo(ze)/le.distance,1),ne==0))continue;ne*=le.intensity,P.r+=ge.r*ne,P.g+=ge.g*ne,P.b+=ge.b*ne}}}function Xe(q,ee,fe){let P=ee.scale.x*o,ue=ee.scale.y*a;fe.isPointsMaterial&&(P*=fe.size,ue*=fe.size);let ae="M"+j(q.x-P*.5)+","+j(q.y-ue*.5)+"h"+j(P)+"v"+j(ue)+"h"+j(-P)+"z",le="";(fe.isSpriteMaterial||fe.isPointsMaterial)&&(le="fill:"+fe.color.getStyle(p.outputColorSpace)+";fill-opacity:"+fe.opacity),z(le,ae)}function oe(q,ee,fe){let P="M"+j(q.positionScreen.x)+","+j(q.positionScreen.y)+"L"+j(ee.positionScreen.x)+","+j(ee.positionScreen.y);if(fe.isLineBasicMaterial){let ue="fill:none;stroke:"+fe.color.getStyle(p.outputColorSpace)+";stroke-opacity:"+fe.opacity+";stroke-width:"+fe.linewidth+";stroke-linecap:"+fe.linecap;fe.isLineDashedMaterial&&(ue=ue+";stroke-dasharray:"+fe.dashSize+","+fe.gapSize),z(ue,P)}}function I(q,ee,fe,P,ue){p.info.render.vertices+=3,p.info.render.faces++;let ae="M"+j(q.positionScreen.x)+","+j(q.positionScreen.y)+"L"+j(ee.positionScreen.x)+","+j(ee.positionScreen.y)+"L"+j(fe.positionScreen.x)+","+j(fe.positionScreen.y)+"z",le="";ue.isMeshBasicMaterial?(_.copy(ue.color),ue.vertexColors&&_.multiply(P.color)):ue.isMeshLambertMaterial||ue.isMeshPhongMaterial||ue.isMeshStandardMaterial?(g.copy(ue.color),ue.vertexColors&&g.multiply(P.color),_.copy(v),L.copy(q.positionWorld).add(ee.positionWorld).add(fe.positionWorld).divideScalar(3),ve(n,L,P.normalModel,_),_.multiply(g).add(ue.emissive)):ue.isMeshNormalMaterial&&(U.copy(P.normalModel).applyMatrix3(k).normalize(),_.setRGB(U.x,U.y,U.z).multiplyScalar(.5).addScalar(.5)),ue.wireframe?le="fill:none;stroke:"+_.getStyle(p.outputColorSpace)+";stroke-opacity:"+ue.opacity+";stroke-width:"+ue.wireframeLinewidth+";stroke-linecap:"+ue.wireframeLinecap+";stroke-linejoin:"+ue.wireframeLinejoin:le="fill:"+_.getStyle(p.outputColorSpace)+";fill-opacity:"+ue.opacity,z(le,ae)}function F(q,ee,fe){let P=ee.x-q.x,ue=ee.y-q.y,ae=P*P+ue*ue;if(ae===0)return;let le=fe/Math.sqrt(ae);P*=le,ue*=le,ee.x+=P,ee.y+=ue,q.x-=P,q.y-=ue}function z(q,ee){m===q?S+=ee:(B(),m=q,S=ee)}function B(){S&&(h=Q(f++),h.setAttribute("d",S),h.setAttribute("style",m),W.appendChild(h)),S="",m=""}function Q(q){return J[q]==null&&(J[q]=document.createElementNS("http://www.w3.org/2000/svg","path"),x==0&&J[q].setAttribute("shape-rendering","crispEdges")),J[q]}}};var Ye=1645088,dt=592396,at=4408913,At=12239302,hi=14988381,ur=15657700,pi=2652852,mi=13908273,Zs=6988588;function Js(i,e){let t=new Wt,n=e.name,r=e.kind,s=e.variant||0,o=/AMD|Radeon/.test(n),a=n.includes("Arc"),l=n.includes(" FE"),c=o?mi:a?pi:l?Zs:[15489591,3577542,9857750,2665874][s%4],u=new Map;function h(g,v,y,R,w){u.has(w)||u.set(w,w.isMaterial?w:new Nt({color:w,metalness:w===At||w===hi?.74:.18,roughness:.42}));let b=new ot(g,u.get(w));return b.position.set(v,y,R),t.add(b),b}let f=(g,v,y,R,w,b,L=Ye,U=0)=>h(U?new Ni(R,w,b,2,U):new Bt(R,w,b),g,v,y,L),d=(g,v,y,R,w,b)=>h(new kn(R,R,w,40).rotateX(Math.PI/2),g,v,y,b),x=(g,v,y,R,w,b)=>h(new oi(R,w,8,48),g,v,y,b),S=(g,v=Ye,y=.035)=>h(new ai(new zn(g.map(R=>new D(...R))),32,y,8),0,0,0,v),m=(g,v,y,R,w,b,L)=>{let U=h(new Us(1,28,18),g,v,y,L);return U.scale.set(R,w,b),U};function p(g,v,y,R,w,b,L="#eee"){if(typeof document>"u")return;let U=document.createElement("canvas");U.width=768,U.height=100;let k=U.getContext("2d");if(!k)return;k.font="bold 82px Arial",k.fillStyle=L,k.textAlign="center",k.fillText(g,384,80,744);let G=new si(U);G.colorSpace=bt;let $=new ot(new dn(w,b),new Cn({map:G,transparent:!0}));$.position.set(v,y,R),R<0&&($.rotation.y=Math.PI),t.add($)}function C(g,v,y,R,w=at,b=dt){d(g,v,y,R,.09,dt);for(let L=0;L<9;L++)h(ts(R,L*Math.PI*2/9),g,v,y+.078,w);x(g,v,y+.065,R*.97,R*.035,b),d(g,v,y+.1,R*.25,.08,Ye),d(g,v,y+.15,R*.13,.035,w)}function E(g,v,y){for(let R=0;R<g;R++)R!==8&&f((R-g/2)*.05,v,y,.036,.13,.02,hi)}function _(g,v,y){for(let R of[-g,g])for(let w of[-v,v])d(R,w,y,.044,.02,At),d(R,w,y+.013,.018,.01,dt)}if(i===0||e.integrated){let g=o?1.7:1.98;if(f(0,0,0,1.75,g,.09,2253643,.04),f(0,0,.102,1.48,g-.28,.15,At,.07),e.socket==="AM5")for(let v of[-1,1])for(let y of[-.44,.44])f(y,.72*v,.18,.17,.17,.03,2377522),f(.71*v,y,.18,.17,.17,.03,2377522);for(let v=0;v<20;v++)for(let y=0;y<20;y++)(v<6||y<6||v>13||y>13)&&f((v-9.5)*.078,(y-9.5)*.078,-.06,.055,.055,e.socket==="AM4"?.18:.025,hi);for(let v of[-1,1])for(let y=0;y<5;y++)f(v*.811,.22-y*.11,.061,.049,.059,.031,hi);p(e.socket||"",0,-.42,.186,.46,.07,"#555"),p(e.integrated?"iGPU":o?"RYZEN":"intel CORE",0,.08,.184,1.3,.21,"#27282a"),p(n.split(" ").at(-1),0,-.24,.185,1,.11,"#333")}else if(i===1){let g=e.size==="ATX"?3.6:2.92,v=/ASRock|PLUS/.test(n)?At:at;f(0,0,0,2.87,g,.08,Bi());for(let y=0;y<12;y++){d(-.82+y*.103,1.005,.11,.036,.105,At),d(-.84,.16+y*.069,.114,.031,.105,At),f(1.275,.25+y*.066,.108,.12,.058,.124,dt);for(let R of[1.25,1.3])f(R,.25+y*.066,.172,.033,.031,.012,at)}for(let y=0;y<13;y++)f(-1.14,.065+y*.095,.273,.41,.045,.07,Ye);for(let y=0;y<5;y++)f(.83,-.95+y*.078,.255,.44,.032,.03,at).rotation.z=.23;d(-.64,-.485,.105,.15,.088,dt),d(-.64,-.485,.16,.123,.055,At),x(-.64,-.485,.19,.095,.008,at),p(e.socket,-.3,.54,.3,.55,.103);for(let y=0;y<4;y++)f(.48+y*.195,1.286,.19,.097,.109,.19,At);for(let y=0;y<7;y++)f(-1.18+y*.25,-g/2+.16,.115,.2,.12,.123,dt);_(1.32,g/2-.12,.055),f(-.3,.53,.13,.85,.84,.17,At),f(-.3,.53,.24,.64,.65,.09,dt),f(-1.14,.58,.24,.45,1.53,.41,v,.04);for(let y=0;y<4;y++)f(.48+y*.195,.52,.16,.112,1.57,.23,y%2?at:Ye);for(let y=0;y<12;y++)f(-.83+y*.096,1.18,.13,.073,.21,.15,v);for(let y=0;y<e.slots;y++)f(-.48,-.23-y*.44,.15,1.55,.19,.12,v),f(-.48,-.43-y*.44,.135,1.61,.105,.19,dt);f(.82,-.81,.11,.82,.84,.2,v),p(n.split(" ").slice(1,3).join(" "),-.48,-.23,.223,1.29,.1),p(n.split(" ")[0],.82,-.8,.22,.72,.135)}else if(i===2){let g=n.includes("RGB");for(let v of[-.42,.42]){f(0,v,0,3,.72,.12,Ye,.04),E(55,v-.36,.06);for(let y=0;y<14;y++)f(-1.34+y*.203,v,.09,.075,.49,.057,at).rotation.z=-.37;f(0,v,.13,1.86,.38,.04,dt),f(0,v+.325,.025,2.95,.095,.16,g?6737663:at,.023),p(n.split(" ").slice(0,2).join(" "),0,v,.16,1.63,.18)}}else if(i===3){let g=e.length/80,v=1.53,y=e.length>310?.76:.53;f(0,0,0,g,v,y,l?At:Ye,.1),f(0,0,y/2,g-.12,v-.14,.04,dt,.04),f(-g/2-.035,0,0,.065,v+.15,y+.05,At),f(-.36,-v/2,-y/2,1.55,.22,.05,2304545),E(28,-v/2-.065,-y/2+.042);for(let b=0;b<30;b++)f(-g*.46+b*g*.032,0,y/2+.042,.017,v-.2,.04,at);if(l)for(let b of[-1,1])f(0,0,y/2+.09,.13,2,.08,At,.025).rotation.z=b*.74;if(o||a)for(let b of[-1,1])for(let L=0;L<3;L++)f(b*(g/2-.18-L*.086),-.57,y/2+.09,.037,.34,.03,a?pi:mi).rotation.z=b*.53;let R=g>3.94?3:2,w=Math.min(.67,(g-.15)/(2*R));for(let b=0;b<R;b++)C((b-(R-1)/2)*(g/R),0,y/2+.1,w,at,a?pi:Ye);f(0,v/2-.04,y/2+.04,g*.91,.05,.06,l?At:o?mi:a?pi:at),p(o?"RADEON":a?"intel ARC":"GEFORCE RTX",0,-.18,-y/2-.015,2,.24)}else if(i===4||r==="nvme"){f(0,0,0,3,.82,.085,1975852);for(let g=0;g<22;g++)g!==5&&f(-1.48,-.337+g*.032,0,.19,.022,.081,hi);for(let g=0;g<4;g++)f(-1.05+.65*g,0,.095,.58,.68,.124,dt);x(1.4,0,.06,.08,.017,hi),f(-.1,0,.175,2.52,.57,.02,Ye),p(n,-.14,.045,.19,2.32,.18),f(-.1,-.17,.19,2.3,.04,.015,/Samsung/.test(n)?mi:pi)}else if(i===5){f(0,0,0,2.4,2.2,1.38,Ye,.07),f(0,0,-.7,2.19,1.95,.04,Wn());for(let g=0;g<4;g++)f(0,.08,.83,.033,1.92,.04,at).rotation.z=g*Math.PI/4;C(0,.08,.71,.94);for(let g=0;g<10;g++)x(0,.08,.89,.1+g*.091,.012,at);_(1.06,.95,.697),p(n,0,-.987,.71,2.04,.13)}else if(i===6){let g=e.size==="ATX"?3.94:3.24;f(0,0,0,1.93,g,3.41,Ye,.06),f(-.97,0,0,.028,g-.27,3.03,3423042),f(0,g/2,0,1.6,.042,2.38,Wn());for(let v of[-1,1])for(let y of[-1,1])d(-1,v*(g/2-.21),y*1.42,.051,.046,At).rotation.y=Math.PI/2;for(let v=0;v<3;v++)f(-.53+.24*v,g/2,1.44,.145,.043,.072,dt);if(d(.63,g/2,1.44,.098,.04,at).rotation.x=Math.PI/2,n.includes("North"))for(let v=0;v<12;v++)f(-.826+v*.15,0,1.74,.086,g-.14,.11,11958854,.01);else{for(let v=-1;v<=1;v++)C(0,v*g*.302,1.72,g*.144,at,n.includes("Pop")?9227511:Ye);for(let v=0;v<36;v++)f(-.889+v*.051,0,1.915,.012,g-.05,.02,at).rotation.z=n.includes("Meshify")?.08:0}for(let v of[-1,1])f(v*.72,-g/2,0,.27,.18,2.9,dt)}else if(i===7&&e.rad){f(-.55,.32,0,2.68,1.31,.36,Ye,.07);for(let g of[-1,1])C(-.55+g*.645,.32,.22,.606);for(let g of[0,.16])S([[.77,.62+g,0],[1.9,.47+g,0],[1.8,-.91+g,.12],[1.13,-.86+g,.16]],dt,.058);d(.85,-.77,.16,.45,.42,Ye),x(.85,-.77,.38,.4,.03,pi),p(n.split(" ")[0],.85,-.77,.39,.7,.135)}else if(i===7){let g=/D15|Peerless/.test(n),v=/D15|U9/.test(n);for(let y=0;y<36;y++)f(0,-.9+y*.053,0,2,.027,g?1.97:.94,At);for(let y=0;y<6;y++)d(-.8+y*.32,-1,0,.072,g?2:1,13411447);f(0,-1.14,0,1,.2,.76,At),f(0,0,g?1.08:.54,1.86,1.86,.26,v?14399898:at,.09),C(0,0,g?1.24:.7,.88,v?8733998:Ye)}else if(r==="fans"){let g=s>1?3:1;for(let v=0;v<g;v++){let y=v*1.93;f(y,0,0,1.91,1.91,.35,s===1?14598559:Ye,.09),C(y,0,.2,.88,s===1?7419177:at,s>1?7460332:dt)}}else if(r==="hdd"||r==="sata"||r==="portable"||r==="optical"){let g=r==="optical"?2.36:1.68;f(0,0,0,2.48,g,r==="hdd"?.49:.26,r==="hdd"?At:Ye,.09);let v=r==="hdd"?.26:.14;if(r==="hdd"&&(d(-.36,0,v,.74,.035,ur),_(1.1,.68,v)),r==="portable"&&s&&x(1,.57,v,.14,.035,mi),r==="portable"&&!s)for(let y=0;y<14;y++)f(-1.07+y*.16,0,v,.06,g-.1,.05,at);f(0,0,v+.05,1.8,.68,.04,r==="hdd"?ur:dt),p(n.split(" ")[0],0,.06,v+.08,1.49,.26,r==="hdd"?"#333":"#fff"),f(0,-.17,v+.078,1.57,.048,.015,c)}else if(r==="screen"){let g=s===3?4.45:3.48;f(0,.36,0,g,2,.15,Ye,.055),f(0,.36,.082,g-.1,1.88,.025,1057592);for(let v=0;v<20;v++)f(0,.07+Math.sin(v*.2)*.44,.11+v*.001,g*.63,.013,.005,c).rotation.z=.18-v*.013;p(n.split(" ")[0],0,-.619,.095,.47,.044),f(0,-.79,-.15,.19,1.24,.23,s===2?At:Ye);for(let v of[-1,1])f(v*.43,-1.35,0,.92,.085,.18,s===2?At:Ye).rotation.y=-v*.48}else if(r==="keys"){let g=[15,18,14,22][s],v=s===2?5:6;f(0,0,0,g*.2+.13,v*.2+.13,.15,Ye,.065);for(let y=0;y<v;y++)for(let R=0;R<g;R++)!y&&R>=4&&R<=9||f((R-(g-1)/2)*.2,(y-(v-1)/2)*.2,.14,.18,.18,.16,R===0&&y===v-1?c:y%2?at:3487292,.025);f((6.5-(g-1)/2)*.2,-(v-1)*.1,.14,1.18,.18,.16,at,.02)}else if(r==="mouse"){m(0,0,0,.72,1.22,.58,Ye);for(let g of[-1,1])m(g*.31,.53,.27,.323,.64,.23,s===2?ur:at);m(0,.54,.49,.095,.24,.105,dt),s===1&&(S([[0,1,0],[0,1.64,0],[.5,1.94,0]]),f(-.66,.11,.14,.18,.65,.27,Ye,.07)),p(s===2?"R":"G",0,-.55,.55,.36,.28)}else if(r==="headset"){S([[-1,.03,0],[-.93,.96,0],[0,1.53,0],[.93,.96,0],[1,.03,0]],s===1?5655461:Ye,.112);for(let g of[-1,1])m(g*.99,-.16,0,.43,.68,.5,at),m(g*.73,-.16,0,.28,.66,.48,dt),x(g*.99,-.16,.46,.24,.037,c);S([[-1,-.37,.32],[-.81,-.84,.77],[-.18,-.98,1]],Ye,.05)}else if(r==="speakers")for(let g of[-1,1])s?f(g,0,0,1.44,2.23,1.28,7817010,.05):m(g,0,0,.88,.87,.81,Ye),d(g,s?-.32:0,.77,.56,.15,dt),d(g,s?-.32:0,.86,.36,.04,s?at:hi),s&&d(g,.66,.69,.21,.11,dt);else if(r==="mic"){f(0,-1.21,0,1.35,.13,1.13,dt,.07),S([[-.63,.3,0],[-.59,-.87,0],[0,-1.12,0],[.59,-.87,0],[.63,.3,0]],at,.062),f(0,.28,0,.9,1.84,.85,s===2?At:Ye,.35);for(let g=0;g<14;g++)x(0,.32+g*.047,0,.45,.018,s===0?mi:at).rotation.x=Math.PI/2;d(0,-.23,.43,.139,.065,at)}else if(r==="camera"){f(0,-.58,0,1.48,.25,.82,Ye,.06),f(0,0,0,s===0?2.41:1.22,1,.73,Ye,.24);for(let g=0;g<3;g++)d(0,0,.39+g*.07,.47-g*.13,.12,[at,dt,1521498][g]);s===2&&x(0,0,.41,.58,.072,ur)}else if(r==="pad"){for(let g of[-1,1])m(g*1,-.15,0,.53,.97,.41,s?ur:Ye).rotation.z=g*.26;f(0,.26,0,2.32,1,.69,s?ur:Ye,.29);for(let g of[-1,1])d(g===-1&&!s?-.96:g*.47,g===-1&&!s?.36:-.14,.43,.217,.17,dt);for(let g=0;g<4;g++)d(1+.22*Math.cos(g*1.57),.35+.22*Math.sin(g*1.57),.43,.092,.09,[mi,Zs,pi,hi][g])}else if(r==="paste")f(0,0,0,1.79,.42,.42,ur,.18),f(0,0,.18,1.35,.39,.12,c,.04),f(-1.27,0,0,.96,.16,.16,dt),f(-1.7,0,0,.09,.56,.44,Ye),f(1.05,0,0,.48,.17,.17,Ye),p(n.split(" ")[1],0,0,.25,1.13,.21);else if(r==="strip")for(let g=0;g<3;g++){x(0,0,g*.14,.92,.05,Ye);for(let v=0;v<18;v++)d(.92*Math.cos(v*.349),.92*Math.sin(v*.349),g*.14+.05,.05,.05,[mi,pi,Zs][v%3])}else if(r==="mat")f(0,0,0,s?4:2.1,1.83,.04,Ye,.018),d(s?1.8:.86,-.73,.03,.083,.02,Zs);else if(r==="ups"){f(0,0,0,1.3,2.36,2.76,Ye,.1),d(0,.48,1.39,.17,.025,Zs),p("APC",0,-.21,1.39,.65,.23),p(e.detail.split(" \xB7 ")[0],0,.14,1.39,.67,.1);for(let g=0;g<9;g++)f(0,-.42-g*.074,1.39,1,.031,.02,dt)}else if(r==="support")f(0,0,0,s?2.8:.15,s?.29:1.8,.21,Ye),f(.25,s?0:.63,.05,.61,.17,.4,at),f(0,s?-.14:-.91,0,s?2.8:.65,.06,.5,s?pi:dt);else if(r==="hub"||r==="capture"&&s===2){f(0,0,0,2.26,1.26,.44,Ye,.12);for(let g=0;g<5;g++)for(let v of[-1,1])f(g*.39-.78,v*.54,.21,.23,.15,.13,dt);p(n.split(" ")[0],0,0,.23,1.36,.24)}else{f(0,0,0,2.24,1.15,.065,1975845),E(20,-.57,.015),f(-1.13,0,0,.085,1.63,.5,At),f(.05,0,.15,1.81,.91,.23,r==="audio"&&!s?mi:Ye,.045);for(let g=0;g<10;g++)f(.11+g*.087,0,.28,.035,.81,.07,at);for(let g=0;g<(r==="nic"?1:r==="audio"?5:r==="usb"?4:2);g++)f(-1.22,.43-g*.216,0,.25,.16,.29,r==="wifi"?hi:at);if(r==="wifi")for(let g of[-1,1])f(-1.57+g*.23,.61,0,.095,1.81,.14,dt,.04).rotation.z=-g*.2;p(n.split(" ")[0],-.43,0,.28,.76,.14)}return t}function Ks(i){let e=new Set;i.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material),t.material.map&&e.add(t.material.map))}),e.forEach(t=>t.dispose())}var dr;function sd(i,e,t){dr??=new Fi({alpha:!0,antialias:!0});let n=dr.domElement;i.append(n);let r=new Rn,s=new Pn(-2,2,1,-1,.01,100);es(r,dr),r.add(new li(16777215,14011318,2.1));let o=new ci(16777215,2.7);o.position.set(4,5,7),r.add(o);let a=Js(e,t),l=new wt().setFromObject(a);a.position.sub(l.getCenter(new D)),r.add(a);let c=l.getSize(new D).length()*.55,u=e===6?-.74:.34,h=.24,f;function d(){let m=n.clientWidth/n.clientHeight;s.top=-(s.bottom=-c/Math.min(1,m)),s.right=-(s.left=-s.top*m),s.position.set(12*Math.sin(u)*Math.cos(h),12*Math.sin(h),12*Math.cos(u)*Math.cos(h)),s.lookAt(0,0,0),s.updateProjectionMatrix(),dr.render(r,s)}let x=()=>{n.clientHeight&&(dr.setPixelRatio(Math.min(devicePixelRatio,2)),dr.setSize(n.clientWidth,n.clientHeight,!1),d())},S=new ResizeObserver(x);return S.observe(n),x(),n.onpointerdown=m=>{n.setPointerCapture(m.pointerId),f=[m.clientX,m.clientY,u,h]},n.onpointermove=m=>{f&&(u=f[2]-(m.clientX-f[0])*.013,h=Ui.clamp(f[3]+(m.clientY-f[1])*.015,-1.5,1.5),d())},n.onpointerup=n.onpointercancel=()=>f=null,()=>{S.disconnect(),n.onpointermove=n.onpointerdown=null,Ks(a),dr.renderLists.dispose()}}var Ge=2171429,ct=1118741,Qe=4672337,tt=11777717,kt=16736291,Dn=15644757,rn=(i,e,t)=>new D(i,e,t);function al(i){let e=new Map;function t(u,h,f,d,x){e.has(x)||e.set(x,x.isMaterial?x:new Nt({color:x,metalness:x===tt||x===Dn?.77:.18,roughness:x===tt?.31:.5}));let S=new ot(u,e.get(x));return i.add(S),S.position.set(h,f,d),S}let n=(u,h,f,d,x,S,m=Ge,p=0)=>t(p?new Ni(d,x,S,2,p):new Bt(d,x,S),u,h,f,m),r=(u,h,f,d,x,S,m=24)=>t(new kn(d,d,x,m).rotateX(Math.PI/2),u,h,f,S),s=(u,h,f,d,x,S)=>t(new oi(d,x,6,36),u,h,f,S),o=(u,h,f)=>t(new ai(new zn(u.map(d=>rn(...d))),18,h,7),0,0,0,f);function a(u,h,f,d=8){r(u,h,f-2,d*1.23,3,ct),s(u,h,f,d,.09*d,Qe),r(u,h,f,d,4,tt);for(let x of[0,Math.PI/2])n(u,h,f+2.3,d*1.5,d*.29,1,ct).rotation.z=x}function l(u,h,f,d){n(u,h,f,2*d,2*d,d*.32,Ge,d*.08),r(u,h,f+d*.16,d*.92,3,ct);for(let x=0;x<9;x++){let S=x*2*Math.PI/9;t(ts(d,S),u,h,f+d*.255,Qe)}for(let x of[-1,1])for(let S of[-1,1])r(u+x*d*.85,h+S*d*.85,f+d*.16,d*.084,4,Qe),r(u+x*d*.85,h+S*d*.85,f+d*.16+2,d*.051,3,ct);s(u,h,f+d*.28,d*.23,d*.014,tt),r(u,h,f+d*.27,d*.245,d*.14,Ge),s(u,h,f+d*.26,d*.91,d*.025,kt)}function c(u,h,f,d,x,S,m,p){let C=Js(u,h),E=new wt().setFromObject(C),_=E.getSize(rn()),g=E.getCenter(rn());return C.scale.set(S/_.x,m/_.y,p/_.z),C.position.copy(rn(f,d,x).sub(g.multiply(C.scale))),i.add(C),C}return{box:n,disc:r,torus:s,tube:o,screw:a,fan:l,part:c}}function od(i){let{box:e}=al(i),t=e(0,0,0,459,432,8,4875883,4);t.material.transparent=!0,t.material.opacity=.23,t.material.metalness=.64,t.material.roughness=.13,t.material.depthWrite=!1;for(let n of[-1,1])e(n*227,0,0,15,442,12,Ge,3),e(0,n*216,0,456,13,12,Ge,3)}function ad(i,e,t,n,r){let s=e.endsWith("video"),o=["Mouse","Keyboard","USB port"].includes(e),a=e.startsWith("SATA");if(!s&&!o&&!a)return!1;let{box:l}=al(i),c=o?88:e==="SATA power"?182:124,u=r?0:15;l(t,n,u,c+18,60,r?54:34,Ge,6),l(t,n,u+23,c,39,26,tt,3),l(t,n,u+36,c-8,32,3,ct),l(t,n-4,u+38,c-20,11,4,o?3176116:Qe);let h=o?4:s?14:e==="SATA"?7:15;for(let f=0;f<h;f++)l(t+(f-(h-1)/2)*(c-30)/h,n+3,u+40,4,7,3,Dn);return a&&l(t-c/2+12,n+5,u+39,6,17,5,Qe),!0}function ld(i,e,t,n,r){let{box:s,disc:o,screw:a,fan:l,tube:c,part:u,torus:h}=al(i),f=e.id,d=e.scene,x=t[1],S=xl(x),m=(_,g,v)=>rn(_-310,250-g,v),p=24;function C(){let _=x.size==="ATX";s(-48,_?30:52,5,285,_?302:264,10,Bi(),4),Gn(i,x.name,-67,_?-88:-62,11,135,11),Gn(i,x.socket,-70,85,25,56,11);for(let g=0;g<10;g++){let v=-123+g*11;for(let[y,R]of[[v,127],[-138,28+g*10.2]])o(y,R,17,4.7,13,Ge),o(y,R,23,4.2,3,tt);s(-145+g*20,_?-103:-73,13,15,8,6,ct)}for(let g=0;g<12;g++){s(81,49+g*7,21,16,6.9,22,ct);for(let v of[-1,1])s(81+v*3.75,49+g*7,32,5,5,2,Qe)}o(-158,-50,18,17,13,ct),o(-158,-50,25,14,4,tt),h(-158,-50,27,11,1,Qe),Gn(i,"+",-158,-50,28,10,12,"#292929");for(let[g,v]of["A1","A2","B1","B2"].entries())Gn(i,v,1+g*19,165,11,15,10);for(let g=0;g<5;g++)s(56,-57+g*6,31,44,2.5,4,tt).rotation.z=.13;s(-173,100,28,30,113,36,tt,3);for(let g=0;g<12;g++)s(-173,54+8*g,48,32,4,9,Qe);for(let g=0;g<10;g++)s(-124+g*12,144,18,9,18,14,tt,1);s(-70,85,15,83,81,12,tt),s(-70,85,22,72,71,5,Ge),n("cpu")&&u(0,t[0],-70,85,28,66,65,10);for(let g=0;g<4;g++){let v=1+g*19;s(v,85,17,13,126,15,ct),s(v,85,25,3,115,2,Qe),s(v,147+(n("clips")&&(g===1||g===3)?7:0),24,11,8,12,tt),(g===1&&n("ramA2")||g===3&&n("ramB2"))&&(s(v,85,38,9,115,34,Qe,2),s(v,85,56,6,112,4,kt,1))}if(n("bracket"))for(let g of[-128,-15])s(g,85,25,12,94,11,tt,2),a(g,123,32,4),a(g,47,32,4);for(let[g,v]of[[4,11],[8,-45]])s(-64,v,13,149,21,6,Ge),s(1,v,20,9,24,10,Dn),n("ssd"+g)&&u(g,t[g],-64,v,22,141,24,8),n("retain"+g)&&a(-134,v,27,4);s(-58,-16,18,222,13,14,tt),s(-58,-16,26,212,4,3,Ge),s(56,-46,20,55,33,19,Qe);for(let[g,v]of S)o(g-310,250-v,12,7,4,Dn),n("screws")&&a(g-310,250-v,16,6);if(n("sink"))if(t[7].rad){o(-70,85,50,43,44,Ge),h(-70,85,73,36,3,kt);for(let g=0;g<2;g++)c([[-40,85+g*12,55],[68,119+g*12,86],[21,194,40+g*12]],5,ct)}else u(7,t[7],-70,85,68,108,109,74);if(n("gpu")&&u(3,t[3],-42,-35,64,Math.min(320,t[3].length),66,74),n("gpuLock"))for(let g of[-6,-49])a(-211,g,76,7);for(let g=16;g<=20;g++)n("card"+g)&&u(g,t[g],-75,-66-(g-16)*11,52,192,18,58)}if(d==="case"){s(0,0,-30,484,475,21,Qe,7),s(-44,38,-14,318,328,10,3158841,4);for(let _ of[-1,1]){s(_*175,-241,32,74,13,111,ct,4),s(_*175,-246,32,65,6,105,Qe,2),s(_*237,0,29,17,406,106,Wn(),3),s(111,_*116,-13,39,132,9,Qe,4);for(let g of[-1,1])a(_*229,g*227,97,5)}for(let _=0;_<3;_++){let g=-110+_*111;s(181,g,-12,85,95,10,Wn(),3),s(-32,g+36,-7,163,6,5,Qe,2),s(118,g,-3,22,69,5,ct,2);for(let v=0;v<7;v++)s(118,g-30+v*10,12,29,3,5,Qe)}for(let[_,g]of S)n("posts")||(o(_-310,250-g,-8,8,4,Qe),o(_-310,250-g,-5,4,3,ct));n("mount")||(s(-67,75,-7,126,90,7,ct,5),s(-67,75,-4,108,75,5,Wn(),3),Gn(i,x.size+"   /   MB TRAY",-43,-44,-6,118,14,"#b2b4b8")),s(54,-173,-9,323,74,16,Wn(),3);for(let _=0;_<6;_++)s(-172+_*49,209,-9,34,11,18,ct,4);for(let _=0;_<2;_++)s(124+_*29,226,98,18,6,6,ct,1);o(198,222,99,9,4,ct),h(198,222,101,7,1.4,n("start")?kt:tt);for(let _ of[-1,1])s(236*_,0,27,16,466,136,Ge,4),s(0,_*231,27,480,15,136,Ge,4),s(119,_*117,0,31,100,17,ct,7);for(let _=0;_<24;_++)s(-198+_*16,230,96,9,6,2,Qe);for(let _=0;_<7;_++)(!n("slots")||_>1)&&s(-211,5-_*16,17,24,10,50,Qe);for(let _ of[-121,115])l(180,_,10,49);if(n("fanFit0")&&l(180,0,10,49),n("fanFit1")&&l(-164,152,57,42),n("fanFit2")&&l(75,158,57,42),n("shield")&&s(-207,100,27,14,122,57,tt,2),n("posts"))for(let[_,g]of S)o(_-310,250-g,-3,8,16,Dn,6);if(n("psu")&&u(5,t[5],-122,-175,32,182,97,94),n("route"))for(let _=0;_<5;_++)c([[-40,-175+_*6,21],[114,-159+_*6,32],[119,146,26+_*6],[95,200,36+_*6],[-147,199,39+_*6]],3,_%2?Qe:Ge);if(n("mount")&&C(),n("cpuFan")&&c([[-51,106,74],[-24,159,66],[-26,161,19]],3,Ge),n("atx"))for(let _=0;_<6;_++)c([[116,30+_*5,12],[102,32+_*5,73],[80,49+_*5,28]],3,_===0?kt:Ge);if(n("gpuWire0")&&c([[28,-40,99],[58,-96,103],[111,-113,5]],7,Ge),n("light")&&s(219,0,79,6,363,6,kt),n("rad")){let _=t[6].name.includes("Q300L");s(_?181:-39,_?4:201,43,_?84:199,_?192:31,46,Ge)}n("hub")&&u(12,t[12],112,-43,56,56,36,18),n("brace")&&s(66,-84,54,12,53,12,tt);for(let _=9;_<=10;_++)n("drive"+_)&&u(_,t[_],_===9?121:55,-175,25,58,82,27);if(n("ties"))for(let _ of[149,3,-142])s(118,_,53,38,7,9,tt);if(!n("panel")&&f!=="panel"||n("refit")){let _=new Wt;od(_),_.position.z=99,i.add(_)}for(let[_,g]of[196,-209].entries())(n("close")||!n("open")&&!r.includes(_))&&a(-227,g,109);["open","close","panel","refit"].includes(f)?p=110:f==="posts"?p=0:f==="screws"?p=16:f==="gpuLock"||f==="ties"?p=76:f==="start"||f==="desktop"?p=96:p=42}else if(d==="board"||d==="ram")C(),p=26;else if(d==="cpu"){let _=f==="film";if(s(0,4,-20,404,383,40,_?Ge:Bi(),18),s(0,4,6,285,287,18,tt,10),s(0,4,17,254,255,9,ct,6),!_){if(!n("cpu")){s(0,4,22,224,224,4,rd(x.socket==="AM4"));for(let g=0;g<5;g++)for(let v=0;v<4;v++)s(-32+g*16,27-v*16,24,11,6,3,g%2?Qe:tt)}for(let g of[-1,1])for(let v of[-1,1])a(g*126,v*126+4,16,6);for(let g=0;g<12;g++)o(-173,-140+g*26,8,11,16,Ge),o(-173,-140+g*26,17,9,4,tt);Gn(i,x.socket+"   /   CPU",0,-161,1,152,20)}if(n("cpu")&&!_&&u(0,t[0],0,4,33,220,226,20),_?s(0,4,28,253,252,14,14259291,6):(s(136,5,28,6,234,9,Qe),n("lock")&&!n("frame")&&s(128,5,38,8,230,8,tt)),n("frame"))for(let g of[-1,1])s(121*g,5,36,22,265,18,Ge),s(0,5+g*120,36,238,20,17,Ge);if(f==="cpu"){let g=o(-109,-102,28,13,7,kt,3);g.rotation.z=.78}p=n("cpu")?46:28}else if(d==="device"||f==="mat")s(0,-44,0,488,242,26,11833709,10),s(0,90,-24,286,172,18,Ge,6),s(0,90,-14,270,152,5,Qe),s(0,5,-10,34,62,12,Ge),s(0,-19,-3,110,23,10,Ge),p=26;else if(d==="ports"||d==="boot"){s(0,10,-18,494,277,29,Bi(),9),e.mode==="plug"&&Gn(i,e.targets[0][2],0,-57,1,148,22);for(let _=0;_<8;_++)s(-165+_*46,110,12,32,31,23,Ge,2),o(-162+_*47,-86,12,12,28,tt);for(let[_,[g,v,y]]of e.targets.entries()){if(ad(i,y,g-310,250-v,!1)){r.includes(_)&&s(g-310,250-v,68,94,47,36,Ge,5);continue}let R=cd(y),w=R>4?R/2:R,b=Math.min(34,210/w),L=w*b+24,U=R>4?92:64;s(g-310,250-v,12,L,U,27,ct,6),s(g-310,250-v,27,L-14,U-14,6,Qe);for(let k=0;k<R;k++)if(!fd(y,k)){let G=g-310+(k%w-(w-1)/2)*b,$=250-v+(R<=4?0:k>=w?-16:16);s(G,$,31,b-4,27,5,Ge),s(G,$,41,6,7,22,Dn)}}p=49}else if(d==="power"||d==="rear"){s(0,-4,0,409,265,135,Ge,10);for(let _=0;_<12;_++)for(let g=0;g<20;g++)o(-174+g*18,92-_*18,68,7,2,Qe,6);s(-83,15,73,127,95,17,3553333,5);for(let _=0;_<3;_++)s(-113+_*30,15+(_===1?10:0),88,9,22,19,tt);s(107,12,74,74,118,23,ct,8),r.length&&(s(-83,15,100,125,90,44,ct,8),c([[-83,15,115],[-92,-86,152],[-183,-171,130]],16,Ge)),p=89}else if(d==="radiator"){s(0,-10,0,416,251,60,Ge,10);for(let _ of[-1,1])l(_*95,-10,35,92);p=68}else d==="heatsink"?(u(7,t[7],0,4,0,286,270,148),p=82):d==="fan"&&(s(0,4,-8,301,301,16,Ge,9),f.startsWith("fans")?l(0,4,25,132):o(0,4,3,123,7,Qe),p=67);let E=e.targets.map(([_,g])=>m(_,g,p));if(e.mode==="driver"&&f!=="open")for(let _ of E)o(_.x,_.y,_.z,9,4,tt),o(_.x,_.y,_.z+3,5,3,ct);for(let _ of r){let{x:g,y:v,z:y}=E[_];e.mode==="paste"?o(g,v,y,g===0?24:12,8,10066338):f==="posts"?o(g,v,y,10,16,Dn,6):f==="open"?o(g,v,y+5,8,3,ct):e.mode==="driver"?a(g,v,y+4,10):f==="bracket"?s(g,v,y,14,98,14,tt,3):f==="ties"?s(g,v,y,38,7,9,tt):f==="route"?c([[-40,-175,22],[110,-99,36],[g,v,y]],5,Ge):f==="clips"&&s(g,v+12,y,13,13,14,kt)}return E}function cd(i){return{"ATX 24":24,CPU_PWR:8,"PCIe 6+2":8,"16-pin GPU":16,HD_AUDIO:10,"USB 2.0":10,"USB 3.x":20,PWR_SW:2,PLED:2,HDD_LED:2,RESET:2}[i]||4}function fd(i,e){return i==="ARGB 5V"&&e===2||i==="USB 2.0"&&e===4||i==="USB 3.x"&&e===9||i==="HD_AUDIO"&&e===8}function ux(i,e,t,n){let r=new Wt,{box:s,disc:o,torus:a,part:l,tube:c,fan:u}=al(r),h=i.id;if(i.mode==="driver"||i.mode==="paste"){let f=i.mode==="paste",d=(x,S,m,p)=>{o(x,0,0,m,S,p).rotation.y=Math.PI/2};d(-78,54,f?5:6,tt),d(-110,11,3,Ge);for(let x=0;x<5;x++)d(-45+x*4,1.4,15,Qe);for(let x=0;x<9;x++)s(4+x*6,10,22,1.4,x%2?5:9,2,tt);if(Gn(r,f?"THERMAL":"PH 2",29,-3,26,59,15),d(-33,34,f?10:14,Ge),d(30,108,f?21:24,f?tt:kt),d(30,75,f?21.5:25,f?kt:Ge),f)d(97,36,9,Qe),d(119,8,24,tt);else{d(90,18,21,Ge);for(let x=0;x<5;x++)d(61+x*4,2,26,Qe)}r.rotation.z=-.36}else if(h==="mount")ld(r,{scene:"board",targets:[]},e,t,[]),r.children.forEach(f=>{f.position.x+=48,f.position.y-=45}),r.scale.setScalar(.48);else if(h==="cpu")l(0,e[0],0,0,0,128,128,17),o(-56,-56,11,6,2,Dn,3).rotation.z=.78;else if(h==="rad"){s(0,0,0,218,115,26,Ge,6);for(let f of[-1,1])u(52*f,0,21,50)}else if(h==="sink"&&e[7].rad){o(0,0,0,62,52,Ge),a(0,0,26,52,4,kt);for(let f of[-1,1])c([[51,f*11,8],[84,f*15,7],[104,46+f*11,-23]],6,ct)}else if(h==="mains"&&!n.length){s(0,0,0,116,77,62,Ge,10);for(let f=-1;f<=1;f++)s(f*30,f?0:10,32,14,28,4,ct);c([[0,-33,0],[13,-66,-22],[109,-44,-40]],12,Ge)}else if(h==="psu")l(5,e[5],0,0,0,175,112,68);else if(h==="gpu")l(3,e[3],0,0,0,263,98,60);else if(h.startsWith("ram")){s(0,0,0,223,57,14,Ge,3);for(let f=0;f<11;f++)s(-95+f*19,0,10,15,36,6,Qe,2);for(let f=0;f<44;f++)f!==20&&s(-107+5*f,-29,6,4,10,2,Dn);s(0,0,15,117,27,3,ct,2),Gn(r,e[2].name.split(" ").slice(0,2).join(" "),0,0,17,102,15);for(let f of[-1,1])for(let d=0;d<4;d++)s(f*(71+d*9),0,14,4,33,4,tt).rotation.z=-.27;s(0,28,4,215,7,9,e[2].name.includes("RGB")?6737663:kt)}else if(h.startsWith("fanFit"))u(0,0,0,63);else if(h==="shield"){s(0,0,0,185,74,8,tt,3);for(let f=0;f<5;f++)s(-70+f*34,0,5,20,46,4,ct)}else if(h==="posts"){o(0,0,0,34,49,Dn,6),o(0,0,25,17,4,Ge);for(let f=0;f<6;f++)o(0,0,-28-f*4,16,3,Dn)}else if(h==="refit"||h==="panel")od(r),r.scale.setScalar(.3);else if(h==="film")s(0,0,0,186,150,4,16089158,5),s(95,0,0,22,34,5,kt);else if(h==="bracket"||h==="brace"||h==="clips"||h==="slots"||h==="lever"||h==="lock"&&i.mode==="slide"){s(0,0,0,123,24,14,tt,6);for(let f of[-1,1])o(f*48,0,9,8,8,ct)}else if(h==="frame"||h==="ties")for(let f of[-1,1])s(f*55,0,0,12,122,12,Qe),s(0,f*55,0,98,12,12,Qe);else if(h==="backplate")s(0,0,0,166,106,22,Qe,6);else if(h==="start"||h==="desktop"||h==="mains"&&n.length===1)s(0,0,0,70,64,26,Ge,5),o(0,0,15,20,8,kt);else if(h==="os"||h==="input")s(0,0,0,112,49,22,Ge,5),s(-72,0,0,34,37,12,tt),s(18,0,12,53,6,3,kt);else if(i.mode==="plug"||["route","pwm","mains"].includes(h)){let f=i.targets[0][2],d=cd(f),x=d>4?d/2:d,S=Math.min(30,197/x);for(let m=0;m<5;m++)c([[-22+m*11,-16,-16],[-28+m*11,-52,-39],[-110+m*9,-68,-55]],5,m===2?kt:Qe);if(ad(r,f,0,0,!0))return r;s(0,0,0,x*S+20,d>4?76:48,61,Ge,5),s(0,d>4?39:25,-3,34,8,42,Qe);for(let m=0;m<d;m++)if(!fd(f,m)){let p=(m%x-(x-1)/2)*S,C=d<=4?0:m>=x?-16:16;s(p,C,31,S-3,26,5,Qe),s(p,C,34,S*.49,15,2,ct)}}else e[i.index]&&l(i.index,e[i.index],0,0,0,174,h.startsWith("ssd")?48:115,45);return r}var ki;function dx(i){if(i.clientWidth){if(!ki){try{ki=new Fi({antialias:!0,alpha:!0}),ki.setPixelRatio(Math.min(devicePixelRatio,2))}catch{ki=new ol,ki.setQuality("low")}ki.setSize(720,680,!1)}return i.append(ki.domElement),ki}}var zi=Ui.clamp;function ud(i,e,t,n,r,s,o,a){let l=e||{id:"complete",scene:"case",targets:[]},c=new Rn,u=new Wt,h=new Pn(-360,360,340,-340,1,3e3);h.position.z=1500;let f=new ci(16775930,2.8);f.position.set(-4,6,8),c.add(u,f,new li(16777215,14734279,2.2));let d=dx(i);es(c,d,.36),d?.isWebGLRenderer&&(d.shadowMap.enabled=!0,d.shadowMap.type=ra,f.castShadow=!0,f.position.multiplyScalar(100),Object.assign(f.shadow.camera,{left:-430,right:430,top:430,bottom:-430,near:20,far:1950}),f.shadow.camera.updateProjectionMatrix(),f.shadow.mapSize.set(1024,1024),f.shadow.normalBias=1.1,f.shadow.bias=-35e-5,f.shadow.autoUpdate=!1);let x=r.length,S=ld(u,l,t,n,r)[x],m=e?ux(l,t,n,r):null;u.traverse(oe=>{oe.isMesh&&!oe.material.transparent&&(oe.receiveShadow=oe.castShadow=!0)}),m&&c.add(m);let p=["driver","paste"].includes(l.mode),C=l.mode==="slide"&&!(l.id==="mains"&&!x),E=["film","panel"].includes(l.id)||l.id==="slots"&&!x,_=rn(0,-245,430),g=rn(),v=rn(),y=rn();u.scale.setScalar(e?["board","ram"].includes(l.scene)?1.34:l.scene==="case"?.9:1.03:1.15),u.position.y=e?78:0,(l.scene==="board"||l.scene==="ram")&&u.position.set(65,40,0);let R=oe=>{let I=document.createElement("div");return I.className=oe,i.append(I),I},w=m&&R("grab"),b=m&&R("dropZone");function L(oe,I){oe.style.left=(360+I.x)/7.2+"%",oe.style.top=(340-I.y)/6.8+"%"}function U(){if(f.shadow.needsUpdate=!0,u.rotation.set(a.pitch,a.yaw,-.038),!m)return;u.updateMatrixWorld();let oe=S.clone().applyMatrix4(u.matrixWorld);if(oe.z=_.z,g.copy(C?oe:_),v.copy(C?_:oe),C&&!E){let I=["clips","lever"].includes(l.id);v.copy(g),v.y=zi(v.y+(I?92:-92),-285,298)}L(b,v),y.copy(g)}m&&(w.tabIndex=0,w.setAttribute("role","group"),w.setAttribute("aria-label",l.tool+". Use arrow keys to move and Enter to release. Escape to return."),w.setAttribute("aria-describedby","message"),w.dataset.label="Drag",b.setAttribute("aria-hidden","true"),m.rotation.x=.23,m.rotation.y=-.26,l.id==="film"&&m.scale.setScalar(1.2),(l.id==="lever"||l.id==="lock"&&C)&&(m.rotation.z=Math.PI/2),(l.id==="clips"||l.id==="slots"&&x)&&m.scale.setScalar(.45));let k,G=!1,$=!1,J,ie=()=>zi(22*720/(i.clientWidth||720),39,54),W=()=>y.distanceTo(v)<=ie()&&y.distanceTo(g)>20;function se(oe=0){if(m){let I=G||!!k?.carry;m.position.copy(y);let F=I?Math.min(1,y.distanceTo(g)/110):0,z=I?zi(1-y.distanceTo(v)/185,0,1):0;l.id==="panel"&&(m.rotation.copy(u.rotation),m.scale.setScalar(.88-.57*z)),l.id==="refit"&&m.scale.setScalar(.3+.58*z),l.id==="mount"&&m.scale.setScalar(.48+.42*z),(l.id==="cpu"||l.id.startsWith("fanFit"))&&m.scale.setScalar(1+.77*z),(l.id==="bracket"||l.id==="shield")&&(m.rotation.z=F*Math.PI/2),l.id==="film"&&(m.rotation.x=.23+F*.6),(l.mode==="plug"||l.id==="cpu"||l.id==="mount"||l.id==="refit")&&(m.rotation.x=.23+(u.rotation.x-.23)*z,m.rotation.y=-.26+(u.rotation.y+.26)*z,m.rotation.z=u.rotation.z*z),p&&(m.rotation.x=.23+oe,m.rotation.z=-.36-F*Math.max(0,y.x/220)*.74,I&&m.position.sub(rn(-114*F,0,0).applyEuler(m.rotation))),l.id.startsWith("ram")&&(m.rotation.z=F*Math.PI/2),L(w,y),i.classList.toggle("holding",!!I),b.classList.toggle("fit",I&&W())}d?.render(c,h)}U(),se();function j(oe){G=!1,k=null,y.copy(g),se(),oe&&o(oe)}function me(){if(!W()){j("Drag the model to the orange ring and release there.");return}$=!0,y.copy(v),se();let oe=()=>s(x,G);if(!d||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return oe();let I=performance.now();function F(z){let B=zi((z-I)/(l.mode==="driver"?315:205),0,1);l.mode==="driver"?se(B*Math.PI*(l.id==="open"?-2:2)):(y.z=430-B*240,se()),B<1?J=requestAnimationFrame(F):oe()}J=requestAnimationFrame(F)}let ve=oe=>{let I=i.getBoundingClientRect();return rn(((oe.clientX-I.left)/I.width-.5)*720,(.5-(oe.clientY-I.top)/I.height)*680,_.z)};function Xe(oe){if(!m)return!1;if(oe.distanceTo(g)<ie())return!0;let I=new ir(rn(oe.x,oe.y,1e3),rn(0,0,-1));return m.updateMatrixWorld(),!!I.intersectObject(m,!0).length}return i.onpointerdown=oe=>{if($||k||oe.button!==0)return;oe.preventDefault(),G&&j();let I=ve(oe);k={from:I,carry:Xe(I),id:oe.pointerId,...a},i.setPointerCapture?.(oe.pointerId)},i.onpointermove=oe=>{if($||!k||k.id!==oe.pointerId)return;let I=ve(oe),F=I.clone().sub(k.from);k.carry?y.copy(g).add(F).lerp(I,Math.min(1,F.length()/120)):(a.yaw=zi(k.yaw+F.x*.005,-.75,.75),a.pitch=zi(k.pitch-F.y*.005,-.6,.6),U()),se()},i.onpointerup=oe=>{$||!k||k.id!==oe.pointerId||(k.carry&&ve(oe).distanceTo(k.from)>16&&y.distanceTo(g)>12?(y.copy(ve(oe)),me()):j())},i.onpointercancel=i.onlostpointercapture=oe=>{!$&&k?.id===oe.pointerId&&j()},w&&(w.onkeydown=oe=>{if($||k)return;let I={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,-1],ArrowUp:[0,1]}[oe.key];if(I){G=!0;let F=oe.shiftKey?10:35;y.x=zi(y.x+I[0]*F,-350,350),y.y=zi(y.y+I[1]*F,-330,330),se();let{x:z,y:B}=v.clone().sub(y);o(W()?"In position. Press Enter to release.":"Move "+[Math.abs(B)>24&&(B>0?"up":"down"),Math.abs(z)>24&&(z>0?"right":"left")].filter(Boolean).join(" and ")+".")}else if(oe.key==="Escape")j("Returned to start.");else if(G&&["Enter"," "].includes(oe.key))me();else return;oe.preventDefault()}),()=>{J&&cancelAnimationFrame(J),f.shadow.dispose(),Ks(c),d?.renderLists?.dispose()}}var kc=i=>String(i).padStart(2,"0"),xn=i=>document.querySelector(i),Un=(i,e,t="",n=!1)=>`<button id="${i}" class="${t}" ${n?"disabled":""}>${e}</button>`,gn=(i,e)=>{let t=xn("#"+i);t&&(t.onclick=e)},hx=[["Intel \xB7 Building a PC","https://www.intel.com/content/www/us/en/gaming/resources/how-to-build-a-gaming-pc.html"],["MSI \xB7 Assembly guide","https://www.msi.com/Landing/how-to-build-a-pc"],["ASUS \xB7 Socket installation","https://www.asus.com/us/support/faq/1047659/"],["Kingston \xB7 M.2 storage","https://www.kingston.com/unitedkingdom/en/blog/personal-storage/install-m2-ssd"],["Noctua \xB7 Starter cooler","https://cdn.noctua.at/media/noctua_nh_u12s_redux_manual_en_web.pdf"],["Noctua \xB7 NT-H2 paste","https://cdn.noctua.at/media/noctua_nt_h2_3.5g_am5_edition_manual_en_web.pdf"],["ARCTIC \xB7 Liquid Freezer III","https://support.arctic.de/liquid-freezer-iii-240"],["NZXT \xB7 Pump monitoring","https://support.nzxt.com/hc/en-us/articles/39794094728219-Should-I-connect-the-3-pin-fan-connector-on-the-Kraken-to-CPU-FAN-or-AIO-PUMP-CPU-OPT"],["Corsair \xB7 PSU connections","https://assets.corsair.com/image/upload/v1697839967/documents/psu/49_002690_AA_WW_RMe_Series_Web_QSG_F.pdf"],["MSI \xB7 RGB voltages","https://us.msi.com/support/technical_details/MB_SPEC_RGB"]];function dd(i,e,t){let n=xn("#workshop"),r=xn("dialog"),s=Yn(i),o=!1,a,l={pitch:.22,yaw:-.3},c=s.errors.filter(f=>f.advisory),u=s.errors.filter(f=>!f.advisory).map(f=>f.message);return s.count<8&&u.unshift("Choose all eight core components, including a graphics option."),u.length?(n.innerHTML=`<div class="blocker"><div class="kicker"><b></b>Assembly check</div><h1>Check your parts</h1><p>${u.join(" ")}</p><div class="actions">${Un("fixBuild","Edit build \u2192","primary")}${Un("practice","Use starter PC")}</div><small>Practice leaves your selected parts and prices unchanged.</small></div>`,gn("fixBuild",t),gn("practice",()=>{o=!0,h(_i)})):h(i),()=>a?.();function h(f){let{parts:d}=Yn(f),x=f.map(w=>w??"-").join("."),S="pcLab.assembly.v2."+x,m=()=>({pos:0,hits:[],factory:!1}),p=m();try{let w=JSON.parse(localStorage.getItem(S));if(w)p=w;else{let b=JSON.parse(localStorage.getItem("pcLab.assembly.v1."+x));if(Number.isInteger(b?.pos)&&b.pos>=0){p.factory=!!b.factory;let L=_l(d,p.factory),U=2,k=!1;for(let G of L){if((G.id==="psu"||G.id==="display"||G.id==="sink"&&p.factory)&&U++,!k&&/^(fanFit|hub|case)/.test(G.id)&&(U++,k=!0),G.phase===5&&L.find($=>$.phase===5)===G&&!d[6].name.includes("Q300L")&&U++,G.id==="os"&&(U+=2),U>=b.pos)break;!G.id.startsWith("fanFit")&&G.id!=="refit"&&U++,p.pos++}}}}catch{}let C=()=>_l(d,p.factory),E=C();(!Number.isInteger(p.pos)||p.pos<0||p.pos>E.length||typeof p.factory!="boolean"||!Array.isArray(p.hits)||p.hits.length>=(E[p.pos]?.targets.length??1)||p.hits.some((w,b)=>w!==b))&&(p=m(),E=C());let _=()=>{try{localStorage.setItem(S,JSON.stringify(p))}catch{}};function g(){e("Restart assembly?",`<p>Clear practice progress for this configuration? Your parts list and prices stay unchanged.</p>${Un("confirmRestart","Restart from step 1","primary")}`),gn("confirmRestart",()=>{r.close(),p=m(),E=C(),R()})}function v(w){p.pos=w,p.hits=[],w<=E.findIndex(b=>b.id==="film")&&(p.factory=!1,E=C()),R(),innerWidth<=800?n.scrollIntoView?.({block:"start"}):xn(".workCopy").scrollTop=0}function y(){e("Assembly manual",`<p>Drag the marked 3D model onto the orange ring. Each successful drop saves your work and advances automatically. Drag elsewhere to turn the view. Undo reverses one move.</p><p>Keyboard users can Tab to the model, move it with arrow keys, then press Enter to release. Hold Shift for finer control. Escape returns the model.</p>
 <p>Use the exact manuals for a real build. Mounts, sockets, pin locations, cables, paste and screw counts differ. Switch off and unplug before working inside the case. Never open a PSU.</p>${hx.map(([w,b])=>`<a class="item" href="${b}" target="_blank" rel="noopener noreferrer">${w} \u2197</a>`).join("")}`)}function R(w=!1){a?.(),_();let b=E[p.pos],L=!b,U=p.hits,k=p.pos,G=new Set(E.slice(0,k).map(me=>me.id)),$=me=>G.has(me),J=`${k} / ${E.length}`,ie=ro.map((me,ve)=>{let Xe=E.findIndex(I=>I.phase===ve),oe=E.findLastIndex(I=>I.phase===ve);return Un("phase"+ve,`<span>${k>oe?"\u2713":kc(ve+1)}</span>${me}`,ve===b?.phase?"active":k>oe?"passed":"",Xe>p.pos)}).join(""),W=`<div class="benchHead"><button id="contents">${o?"Starter PC":"Steps"} \xB7 ${J} \u2630</button><div>${Un("manual","Manual \u2197")}${Un("restart","Restart")}</div></div><div class="meter"><b style="width:${100*k/E.length}%"></b></div>`,se='<div id="drawing"></div>';if(L)n.innerHTML=`<section class="workCopy">${W}<div class="workText"><div class="kicker"><b></b>POST passed \xB7 simulation</div><h1>Ready to run</h1><p>${d[0].name} \xB7 ${d[2].gb} GB RAM \xB7 ${d[3].name}</p><p>All ${E.length} steps completed. After installing the OS on a real PC, install official drivers and updates, then check temperatures and stability.</p><div class="actions">${Un("returnBuild","View build \u2192","primary")}${Un("again","Practice again")}</div></div></section><div class="bench">${se}</div>`,o&&(xn("#returnBuild").textContent="Back to my build \u2192"),gn("returnBuild",t),gn("again",g);else{let me=b.id==="input"?[d[24]?.name,d[25]?.name].filter(Boolean).join(" \xB7 "):d[b.index]?.name,ve=b.targets[U.length][2],Xe=b.mode==="driver"?"Drag the screwdriver to the marked screw.":b.mode==="paste"?"Drag the syringe to the marked spot.":b.mode==="plug"?"Drag the connector to the marked port.":b.mode==="slide"&&!(b.id==="mains"&&!U.length)?"Slide the highlighted piece to the ring.":`Drag the ${b.tool.toLowerCase()} to the ring.`;n.innerHTML=`<section class="workCopy">${W}<div class="workText">
 <div class="kicker"><b></b>${ro[b.phase]} / Step ${kc(p.pos+1)}</div>
 <h1>${b.title}</h1>${me?`<strong class="benchItem">${me}</strong>`:""}
 <p>${b.text}</p>${b.id==="open"&&!o&&c.length?`<small>${c.map(oe=>oe.message).join(" ")}</small>`:""}
 <div class="toolRow"><span id="message" role="status">${Xe} ${ve?`<b>${ve}</b>`:""}</span></div>
 ${b.id==="film"?`<div class="pasteOptions"><strong>Practice surface</strong><label><input type="radio" name="surface" id="clean" ${p.factory?"":"checked"}> Clean surfaces \xB7 apply fresh paste</label><label><input type="radio" name="surface" id="coated" ${p.factory?"checked":""}> Factory paste \xB7 skip application</label><small>${d[7].name.includes("redux")||d[7].name.includes("Kraken")?"This cooler normally ships with paste. Choose clean surfaces to practice a reinstallation.":"Inspect the base and use the path that matches your cooler."}</small></div>`:""}
 <div class="workActions">${Un("undoAction","\u21B6 Undo","",!U.length&&!p.pos)}<small>Drag empty space to rotate</small></div>
 </div></section><div class="bench"><div class="benchLabel">${b.tool} <span>Move ${U.length+1} / ${b.targets.length}</span></div>${se}<small>Practice layout \xB7 Follow your hardware manuals</small></div>`,gn("undoAction",()=>{U.length?U.pop():p.pos>0&&(p.pos--,p.hits=E[p.pos].targets.slice(0,-1).map((oe,I)=>I)),R()});for(let oe of["clean","coated"])xn("#"+oe)&&(xn("#"+oe).onchange=()=>{p.factory=oe==="coated",E=C(),R()})}a=ud(xn("#drawing"),b,d,$,U,(me,ve)=>{U.push(me),U.length===b.targets.length&&(p.pos++,p.hits=[]),R(ve)},me=>{xn("#message").textContent=me,xn("#message").classList.add("alert")},l),w&&(xn(".grab")||xn("#returnBuild"))?.focus({preventScroll:!0}),n.insertAdjacentHTML("beforeend",`<div class="timeline">${ie}</div>`);function j(me){me<p.pos?(e("Replay from here?",`<p>This rewinds the simulation to step ${me+1}. Later steps will need to be done again.</p>${Un("confirmReplay","Replay","primary")}`),gn("confirmReplay",()=>{r.close(),v(me)})):r.close()}ro.forEach((me,ve)=>gn("phase"+ve,()=>j(E.findIndex(Xe=>Xe.phase===ve)))),gn("manual",y),gn("restart",g),gn("contents",()=>{e("Assembly steps",E.map((me,ve)=>Un("goStep"+ve,`${kc(ve+1)} / ${me.title} ${ve<k?"\u2713":""}`,"item",ve>p.pos)).join("")),E.forEach((me,ve)=>gn("goStep"+ve,()=>j(ve)))})}R()}}var js={PHP:68.56,USD:1.0695,EUR:1,JPY:173.21,GBP:.83718,AUD:1.6412,CAD:1.5362,SGD:1.3894,HKD:8.3825,CNY:7.1433,INR:99.3505,MYR:4.4481,THB:36.267,IDR:19709.66,KRW:1427.52,NZD:1.9855,CZK:24.493,DKK:7.4748,HUF:365.58,PLN:4.4243,RON:5.3489,SEK:11.238,CHF:.9249,ISK:135.8,NOK:10.664,TRY:55.1905,BRL:6.0418,ILS:3.5323,MXN:21.322,ZAR:18.9841};function zc(i){let e=js[i]/js.USD,t=new Intl.NumberFormat("en-PH",{style:"currency",currency:i,minimumFractionDigits:0}),n=t.resolvedOptions().maximumFractionDigits,r=s=>Number((s*e).toFixed(n));return{local:r,usd:s=>s/e,money:s=>t.format(r(s)),rate:e,decimals:n}}function pd(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new Kt,c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let x=0;x<d.count;++x)h.push(d.getX(x)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in s){let h=hd(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let S=0;S<o[u].length;++S)d.push(o[u][S][f]);let x=hd(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}return l}function hd(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new Ft(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let x=0;x<t;x++){let S=u.getComponent(f,x);a.setComponent(f+h,x,S)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function md(i,e){let t=new Fi({alpha:!0,antialias:!0}),n=t.domElement;i.prepend(n);let r=new Rn,s=new Pn(-3,3,3,-3,.1,90);es(r,t,.32),r.add(new li(16777215,16770239,1.65));for(let[I,F,z,B]of[[3,6,4,2.3],[-4,1,3,1.1],[2,2,-4,2]]){let Q=new ci(16775406,B);Q.position.set(I,F,z),r.add(Q)}let o=2697509,a=1447444,l=4802884,c=11382436,u=14868178,h=16737068,f=new Map,d=Array.from({length:8},()=>new Wt);r.add(...d);let x=6;function S(I,F,z,B,Q,q=0,ee=0,fe=0){f.has(F)||f.set(F,F.isMaterial?F:new Nt({color:F,metalness:.29,roughness:.56,emissive:F===h?11743488:0}));let P=new ot(I,f.get(F));return P.position.set(z,B,Q),P.rotation.set(q,ee,fe),d[x].add(P),P}let m=(I,F,z,B,Q,q,ee=o,fe=0)=>S(fe?new Ni(B,Q,q,2,fe):new Bt(B,Q,q),ee,I,F,z),p=(I,F,z,B,Q,q,ee=0)=>S(new kn(B,B,Q,40).rotateX(Math.PI/2),q,I,F,z,0,ee),C=(I,F,z,B,Q,q,ee=0)=>S(new oi(B,Q,10,64),q,I,F,z,0,ee);function E(I,F,z,B,Q,q,ee="white"){let fe=document.createElement("canvas");fe.width=512,fe.height=96;let P=fe.getContext("2d");P.fillStyle=ee,P.font="bold 78px Arial",P.textAlign="center",P.fillText(I,256,78,502);let ue=new si(fe);ue.colorSpace=bt,S(new dn(Q,q),new Cn({map:ue,transparent:!0}),F,z,B)}function _(I,F=.024,z=a){S(new ai(new zn(I.map(B=>new D(...B))),28,F,8),z,0,0,0)}m(0,0,-.94,4,4.2,.14,o,.035);for(let I of[-1,1]){m(0,I*2.06,0,4.14,.13,2.06,o,.035),m(I*2,0,0,.13,4.14,2.04,o,.025);for(let F of[-1,1])m(I*1.69,-2.19,F*.73,.38,.16,.37,a,.03),p(I*1.992,F*1.99,1.031,.043,.016,l),p(I*1.992,F*1.99,1.041,.019,.01,a)}m(-.23,2.131,0,3.05,.015,1.61,Wn());for(let I=0;I<59;I++)m(-1.71+I*.051,2.143,0,.016,.01,1.6,l);for(let I=0;I<3;I++)m(1.69,2.13,.46-I*.23,.085,.022,.158,a);S(new kn(.088,.088,.022,30),h,1.69,2.136,-.42);for(let I=0;I<10;I++)m(-1.89,-.92+I*.157,.14,.115,.105,1.55,l);function g(I,F,z,B,Q){let q=d[x].children.length;m(0,0,0,2*B,2*B,.15,a,.055),p(0,0,.085,B*.96,.04,l);for(let fe=0;fe<9;fe++){let P=fe*2*Math.PI/9;S(ts(B,P),5856095,0,0,.13)}C(0,0,.153,.89*B,.036,9714978),C(0,0,.18,.89*B,.019,h),C(0,0,.172,.82*B,.008,16761492),p(0,0,.16,.29*B,.084,o),p(0,0,.206,.205*B,.014,l),C(0,0,.218,.21*B,.007,h);for(let fe of[-1,1])for(let P of[-1,1])p(fe*.86*B,P*.86*B,.083,.026,.02,l);let ee=new je().makeRotationY(Q).setPosition(I,F,z);d[x].children.slice(q).forEach(fe=>fe.applyMatrix4(ee))}m(2.071,0,0,.045,4.09,1.94,a);for(let I of[-1.31,0,1.31])g(2.13,I,0,.65,Math.PI/2);for(let I of[-1,1])m(2.18,0,I*.87,.29,4.21,.26,o,.03),m(2.18,I*2.055,0,.29,.14,1.83,o,.025);g(-1.79,1.31,.15,.54,Math.PI/2);for(let I of[-.34,.95])g(1.77,I,.06,.63,-Math.PI/2);m(.01,-1.072,.01,3.87,.045,1.96,l);for(let I=0;I<30;I++)m(.18+I*.05,-1.043,.14,.024,.01,1.37,a);m(1,-1.57,.94,1.89,.91,.11,o);for(let I=0;I<26;I++)m(.38+I*.052,-1.565,1,.024,.53,.015,a);x=5,m(-.94,-1.56,.12,1.94,.89,1.74,a,.035),m(-.94,-1.56,.992,1.59,.54,.016,o),E("RM650",-.94,-1.56,1.007,1.16,.245);for(let I of[-1,1])for(let F of[-1,1])p(-.94+I*.87,-1.56+F*.336,1,.024,.02,c);x=1,m(-.5,.395,-.68,2.72,2.76,.09,Bi());for(let I=0;I<26;I++){let F=-1.73+I*.097;m(F,.38,-.628,.009,2.62,.01,l);for(let z=0;z<6;z++)m(F,-.82+z*.48,-.612,.042,.065,.025,z%2?c:a)}for(let I=0;I<9;I++)m(-1.14+I*.13,1.57,-.52,.105,.21,.2,l),p(-1.17+I*.13,1.378,-.507,.046,.15,c),p(-1.32,.24+I*.12,-.508,.044,.16,u);m(-1.6,.91,-.46,.37,1.49,.37,l,.028);for(let I=0;I<17;I++)m(-1.61,.39+I*.073,-.262,.33,.034,.075,o);m(.48,-.48,-.5,.56,.53,.23,l);for(let I=0;I<8;I++)m(.48,-.69+I*.06,-.362,.52,.031,.055,o);for(let I=0;I<3;I++)m(-.95,-.85+I*.19,-.536,1.56,.074,.16,I===1?l:a);for(let I=0;I<8;I++)_([[.77,.99-I*.043,-.41],[1.15,.98-I*.043,.05],[1.35,.96-I*.043,-.24],[1.36,.95-I*.043,-.89]],.019,I%2?a:l);for(let I of[-1,1])for(let F=0;F<12;F++)m(.76+I*.035,.68+F*.062,-.542,.043,.045,.13,a);p(.06,-.6,-.6,.165,.06,a),p(.06,-.6,-.556,.14,.04,c),C(.06,-.6,-.53,.126,.009,u);for(let I=0;I<8;I++)m(-1.73+I*.103,-.924,-.54,.072,.062,.075,I%2?c:o);x=0,m(-.73,.913,-.526,.996,.959,.146,a),m(-.73,.913,-.42,.883,.866,.12,c,.025),m(-.73,.913,-.33,.798,.786,.08,4219210),m(-.73,.913,-.26,.714,.701,.1,u,.046),E("RYZEN",-.73,.91,-.201,.59,.148,"#323842");for(let I of[-1,1])for(let F of[-1,1])p(-.73+I*.446,.91+F*.419,-.435,.033,.034,c);x=2;for(let I=0;I<4;I++){let F=-.025+I*.182;m(F,.9,-.524,.123,1.569,.174,a);for(let z of[-1,1])m(F,.9+z*.75,-.417,.117,.083,.08,c);if(I%2){m(F,.9,-.313,.106,1.367,.433,l,.02),m(F,.9,-.084,.079,1.332,.053,h,.022);for(let z=0;z<12;z++)m(F-.056,.334+z*.098,-.275,.017,.036,.313,a)}}x=4,m(-.753,.163,-.45,1.374,.254,.093,o,.018);for(let I=0;I<4;I++)m(-1.21+I*.297,.163,-.389,.245,.194,.048,a);E("NVMe",-.808,.16,-.359,.507,.115),p(-.14,.163,-.38,.042,.047,c),x=3,m(-.413,-.326,.122,2.956,.52,1.528,a,.045),m(-.413,-.057,.126,2.91,.045,1.461,l,.018);for(let I=0;I<27;I++)m(-1.73+I*.097,-.029,.13,.052,.019,1.21,o);for(let I=0;I<59;I++)m(-1.79+I*.047,-.34,.894,.019,.276,.028,c);m(-.43,-.323,.933,2.94,.415,.064,o,.025),m(-1.151,-.153,.971,1.316,.022,.019,h),E("GEFORCE RTX",-.854,-.337,.972,1.639,.158);for(let I=0;I<8;I++)m(.452+I*.067,-.322,.977,.029,.259,.02,l).rotation.z=-.37;for(let I=0;I<6;I++)_([[.049+I*.045,-.3,.93],[.06+I*.045,-.35,1.075],[.103+I*.045,-.724,1.081],[.16+I*.045,-.93,.85],[.24+I*.045,-1.19,.65]],.021,I%2?o:l);x=7;for(let I=0;I<22;I++)m(-.73,.42+I*.047,.12,1.05,.025,.65,c);for(let I of[-1,1])for(let F of[-1,1])p(-.73+I*.4,.91+F*.4,.13,.045,.72,l);g(-.73,.91,.51,.55,0);for(let I of d){let F=new Map;for(let z of I.children){z.updateMatrix();let B=z.geometry.index?z.geometry.toNonIndexed():z.geometry;B.applyMatrix4(z.matrix),F.has(z.material)||F.set(z.material,[]),F.get(z.material).push(B)}I.clear();for(let[z,B]of F)I.add(new ot(pd(B),z))}let v=[[-.93,1.08,-.19],[-1.54,.48,-.25],[.51,1,-.05],[-1.74,-.32,1],[-.15,.155,-.355],[-1.59,-1.54,1],[2.28,1.37,.15],[-.73,.91,.73]],y=.56,R=.29,w=1,b=!1,L,U,k=0,G=[[-.18,.38,1.9],[-.77,.32,.45],[.95,.53,1.25],[-.72,-.4,1.29],[.37,.07,1.6],[-.66,-.48,.82],[0,0,0],[-.48,.42,3.3]],$=new Map;function J(){let I=new Map([[8,[-.7,-.76,-.36,1.2]],[9,[1.42,.55,-.62,.71]],[10,[.99,-1.55,1.03,1.02]],[11,[.01,1.74,.3,2.13]],[12,[1.35,-.56,-.52,.65]],[15,[.92,-.91,.82,.4]]]),F=0;for(let z=16;z<=20;z++)j[z]?.detail.startsWith("PCIe")&&I.set(z,[-1.09,-.66-F++*.14,.05,1.55]);j[7]?.rad&&I.set(7,[-.44,1.24,.31,2.15]),j[13]&&I.set(13,[1.74,.18,.84,.57]);for(let[z,B]of $)(!I.has(z)||B.userData.model!==j[z])&&(r.remove(B),Ks(B),$.delete(z));for(let[z,[B,Q,q,ee]]of I){if(!j[z])continue;let fe=$.get(z);if(!fe){fe=Js(z,j[z]),fe.userData.model=j[z];let P=new wt().setFromObject(fe),ue=ee/P.getSize(new D).x;fe.scale.setScalar(ue),(z===11||z>=16)&&(fe.rotation.x=-Math.PI/2),r.add(fe),$.set(z,fe)}fe.userData.anchor=[B,Q,q]}}let ie=d.map(I=>new wt().setFromObject(I).getCenter(new D)),W=d.map(I=>new wt().setFromObject(I).getSize(new D).length());t.setSize(210,146,!1),d.forEach((I,F)=>{d.forEach(B=>B.visible=B===I);let z=W[F]*.45;s.top=z,s.bottom=-z,s.left=-z*1.44,s.right=-s.left,s.position.copy(ie[F]).add(new D(F===2?8:5,5,10)),s.lookAt(ie[F]),s.updateProjectionMatrix(),t.render(r,s),document.querySelector("#thumb"+F).src=n.toDataURL()});let se=!1,j=[],me=!1,ve=i.querySelector("#pin");function Xe(){if(L=i.clientWidth,U=i.clientHeight,!L||!U)return;let I=se&&j[k],F=w*(I?Math.min(L,U)/(W[k]*1.32):Math.min(L/6.5,U/6.35)/(b?1.31:1));s.left=-(s.right=L/F/2),s.bottom=-(s.top=U/F/2),d.forEach((ae,le)=>{ae.visible=I?le===k:!!j[le]&&(le!==7||me||k===7||b),ae.position.set(...b&&!I?G[le]:[0,0,0])}),j[3]?.integrated&&(d[3].visible=!1),j[7]?.rad&&(d[7].visible=!1);for(let[ae,le]of $){let[ge,ze,ne]=le.userData.anchor;le.position.set(ge,ze,ne+(b?1.12:0))}d[3].position.x+=1.88*(d[3].scale.x-1);let z=I?ie[k].clone().multiply(d[k].scale).add(d[k].position):new D(.1,-.05,0);s.position.set(12*Math.sin(y)*Math.cos(R),12*Math.sin(R),12*Math.cos(y)*Math.cos(R)).add(z),s.lookAt(z),s.updateProjectionMatrix(),t.render(r,s),ve.hidden=!!I||!j[k]||me;let B=i.querySelector("svg.lines");if(ve.hidden){B.innerHTML="";return}let Q=new D(...v[k]).multiply(d[k].scale).add(d[k].position).project(s),q=(1+Q.x)*L/2,ee=(1-Q.y)*U/2,fe=q<L*.56,P=fe?L*.06:L*.94,ue=Math.max(65,Math.min(U-75,ee+(ee<U/2?-1:1)*U*.11));ve.style.left=P-(fe?0:ve.offsetWidth)+"px",ve.style.top=ue+"px",B.innerHTML=`<path d="M${P} ${ue} H${(P+q)*.5} L${q} ${ee}"/><circle cx="${q}" cy="${ee}" r="11"/><circle cx="${q}" cy="${ee}" r="4"/>`}new ResizeObserver(()=>{t.setPixelRatio(Math.min(devicePixelRatio,2)),t.setSize(i.clientWidth,i.clientHeight),Xe()}).observe(i);let oe;return n.onpointerdown=I=>{oe=[I.clientX,I.clientY,y,R],n.setPointerCapture(I.pointerId)},n.onpointermove=I=>{oe&&(y=oe[2]-(I.clientX-oe[0])*.009,R=Ui.clamp(oe[3]+(I.clientY-oe[1])*.009,-1.22,1.22),Xe())},n.onpointerup=I=>{if(oe&&Math.hypot(I.clientX-oe[0],I.clientY-oe[1])<5){let F=n.getBoundingClientRect(),z=new ir;z.setFromCamera({x:2*(I.clientX-F.left)/F.width-1,y:1-2*(I.clientY-F.top)/F.height},s);let B=z.intersectObjects([...d.filter(Q=>Q.visible),...$.values()])[0];if(B){let Q=B.object.parent;e(d.includes(Q)?d.indexOf(Q):[...$].find(([,q])=>q===Q)[0])}}oe=null},n.onpointercancel=()=>oe=null,(I,F,z)=>{if(I==="home"&&(y=.56,R=.29,w=1),(I==="plus"||I==="minus")&&(w=Ui.clamp(w*(I==="plus"?1.15:1/1.15),.65,2.3)),I==="spread"&&(b=!b,se=!1),I==="solo"&&(se=!se,b=!1),I==="assembled"&&(se=b=!1),i.dataset.mode=se?"solo":b?"spread":"assembled",I==="select"){me=F<0,k=me?0:F,j=ls(z),J(),me&&(se=!1),i.dataset.mode=se?"solo":b?"spread":"assembled",d[3].scale.x=(j[3]?.length||227.2)/285,d[1].scale.y=j[1]?.size==="ATX"?1.07:1,d[6].scale.x=j[6]?.size==="mATX"?.94:1,d[2].scale.z=j[2]?.ddr===4?1.14:1,d[7].scale.z=(j[7]?.height||158)/158;for(let B of[0,3,4,5])for(let Q of d[B].children)if(Q.material.map){let q=Q.material.map.image,ee=q.getContext("2d");ee.clearRect(0,0,512,96),ee.fillText(B===3?j[3]?.name.includes("Radeon")?"RADEON":j[3]?.name.includes("Arc")?"INTEL ARC":"GEFORCE RTX":B===4?j[4]?.name.split(" ")[0]||"":B===5?j[5]?.capacity+" W":j[0]?.socket.startsWith("AM")?"RYZEN":"CORE",256,78,502),Q.material.map.needsUpdate=!0}}Xe()}}var ns=[["CPU","Processor (CPU)","The central processing unit runs instructions. Every time you open an app or move a character in a game, the CPU works out what happens next.",[["Cores","Each core can work on a separate task."],["Clock speed","Measured in GHz, this tells you how many cycles a core runs each second."],["Socket","The CPU must fit the socket on your motherboard."]]],["Motherboard","Motherboard","The motherboard is the main circuit board. It connects the processor, memory, storage and graphics card so they can exchange data.",[["Chipset","Determines which processor families and features the board supports."],["Form factor","ATX boards need more room than Micro-ATX boards."],["Memory slots","Each board takes a specific memory generation, such as DDR5."]]],["RAM","Memory (RAM)","Random access memory holds the data your CPU needs right now. Open apps share this space. When the power goes off, its contents disappear.",[["Capacity","More gigabytes let you keep more apps open at once."],["Generation","DDR4 and DDR5 use different electrical connections and notches."],["Channels","Two matching sticks in the recommended slots can transfer data in parallel."]]],["GPU","Graphics card (GPU)","The graphics processing unit calculates many pixels at once. It turns scenes into images for your monitor and accelerates work like video editing.",[["Video memory","VRAM holds textures and other data the GPU uses."],["Card length","Measure space between the rear slots and the front fans."],["Power","Check the recommended system wattage and required power cables."]]],["SSD","Storage (SSD)","A solid-state drive stores your operating system, apps and files. Unlike RAM, it keeps data even when you shut down.",[["Capacity","A 2 TB drive stores about twice as much as a 1 TB drive."],["M.2 size","An M.2 2280 drive measures 22 mm by 80 mm."],["NVMe","This protocol lets an SSD communicate over PCI Express lanes."]]],["PSU","Power supply (PSU)","The power supply converts electricity from the wall into the low-voltage power your PC components use.",[["Wattage","The rated output tells you how much power the supply can deliver."],["Connectors","Check the plugs needed by your board, CPU and graphics card."],["Efficiency","Higher efficiency means less energy is wasted as heat."]]],["Case","PC case","The case holds the parts in place and guides air through the system. Its size limits which boards, coolers and graphics cards fit.",[["Board support","The case needs mounting holes for your board size."],["Clearance","Front fans and radiators can reduce space for a long GPU."],["Airflow","Intake fans bring in cool air. Exhaust fans push hot air out."]]],["Cooler","CPU cooler","Heat moves from the CPU into a metal base, along heat pipes and out through a stack of fins. A fan moves air over those fins to carry the heat away.",[["Mount","The mounting kit must support the CPU socket."],["Height","The side panel must close over the top of the cooler."],["Heat load","A bigger heatsink can dissipate more heat at lower fan speeds."]]]];var Vc=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];var Hc=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];var Gc=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];var Wc=[["path",{d:"m9 18 6-6-6-6"}]];var Xc=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];var qc=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];var $c=[["path",{d:"M5 12h14"}]];var Yc=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var ll=[["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M16.472 7.528A5 10 0 1 0 13 21.798"}],["path",{d:"M21.798 11A10 5 0 1 0 19 15.57"}]];var Zc=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];var Jc=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var px={ArrowRight:Hc,ArrowLeft:Vc,Plus:Yc,Minus:$c,RotateCcw:Zc,Maximize:Xc,Minimize:qc,Rotate3d:ll,X:Jc,ArrowUpRight:Gc,ChevronRight:Wc},Je=i=>document.querySelector(i),gi=i=>`<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">${px[i].map(([e,t])=>`<${e} ${Object.entries(t).map(([n,r])=>`${n}="${r}"`).join(" ")}/>`).join("")}</svg>`;document.querySelectorAll("i").forEach(i=>i.outerHTML=gi(i.dataset.i));var St=(i,e,t="")=>`<button id="${i}" class="${t}">${e}</button>`,it=(i,e)=>Je("#"+i).onclick=e,eo=i=>String(i+1).padStart(2,"0"),Hi=["Processor","Motherboard","Memory","Graphics card","Storage","Power supply","Case","CPU cooler"];Hi.push(...ff);var mx=["Central processing unit","Main circuit board","Random access memory","Graphics processing unit","Solid-state drive","Power supply unit","Computer chassis","Air cooling"],yd=Je("aside"),zt=Je("dialog"),rs=Je("#stage"),vn="PHP",Qs=0,gd=i=>_i.map((e,t)=>t===7&&i.length===7?0:i[t]??null),yn=0,_n=!1,Mt=_i.slice(),sn={},on=1200,$t=null,is=null;try{let i=JSON.parse(localStorage.pcLab);i&&(Mt=gd(i.parts),Object.hasOwn(js,i.currency)&&(vn=i.currency),sn=i.prices||{},on=i.budget??1200,$t=i.saved||null,$t&&($t.parts=gd($t.parts)))}catch{}var Fn=zc(vn),Sn=i=>Fn.money(i),xd=new Intl.DisplayNames(["en"],{type:"currency"}),Vi=i=>sn[i.name]??i.price,vd=()=>{try{localStorage.pcLab=JSON.stringify({parts:Mt,prices:sn,budget:on,saved:$t,currency:vn})}catch{}};Je("#tags").innerHTML=ns.map(([i],e)=>St("tag"+e,`<span>${eo(e)}</span><img id="thumb${e}" alt=""><b>${i}</b>`)).join("");var hr=()=>{};try{hr=md(rs,dl)}catch{rs.classList.add("fallback"),rs.insertAdjacentHTML("afterbegin","<p>WebGL is unavailable. Use the parts index below.</p>")}var jc;function Sd(){jc?.(),jc=null}zt.addEventListener("close",Sd);function Gi(i,e){Sd(),zt.innerHTML=`<div class="row"><h2 id="modalTitle">${i}</h2>${St("close",gi("X"))}</div>${e}`,it("close",()=>zt.close()),Je("#close").ariaLabel="Close",zt.open||zt.showModal(),zt.scrollTop=0}zt.onclick=i=>{let e=zt.getBoundingClientRect();i.target===zt&&(i.clientX<e.left||i.clientX>e.right||i.clientY<e.top||i.clientY>e.bottom)&&zt.close()};function dl(i){if(_n){ef(i);return}yn=i,xi(),rs.classList.contains("big")&&tf(),innerWidth<801&&(Je("#tag"+yn).scrollIntoView?.({inline:"center",block:"nearest"}),window.scrollTo?.(0,0))}function gx(){Gi("Field guide",Hi.slice(0,8).map((i,e)=>St("lesson"+e,eo(e)+" / "+i+gi("ArrowUpRight"),"item")).join("")),Hi.slice(0,8).forEach((i,e)=>it("lesson"+e,()=>{zt.close(),_n&&Wi("learn"),dl(e)}))}function xx(){let[i,,e,t]=ns[yn];yd.innerHTML=`<article><div class="kicker"><b></b> Lesson ${eo(yn)} / 08</div>
 <h1 class="n${yn}">${Hi[yn]}</h1><div class="sub">${mx[yn]}</div><p class="lead">${e}</p>
 <div class="gloss">${t.map(([n,r])=>`<div><strong>${n}</strong><span>${r}</span></div>`).join("")}</div>
 <div class="actions">${St("next",(yn===7?"Build a PC":"Next lesson")+gi("ArrowRight"),"primary")}${St("practicePart","Assembly "+gi("ArrowUpRight"))}</div></article>`,it("practicePart",()=>Wi("assembly")),it("next",()=>{yn===7?Wi("build"):dl(yn+1)}),Je("#pin").textContent=i+" \u2197"}var fl=i=>i.errors.map(e=>`<p class="warning">${e.message}</p>`).join(""),Qc=i=>i.errors.length?i.errors.length+" fit or power warning"+(i.errors.length===1?"":"s"):i.count<8?i.count+" / 8 installed":"Basic checks passed";function ss(i){is={parts:Mt,prices:{...sn}},Mt=i,zt.close(),xi()}function ef(i){Qs=as(i),Gi(Hi[i],`<input type="search" id="search" placeholder="Search models or specs" aria-label="Search models or specs"><div class="row filter"><label><input type="checkbox" id="fits"> Hide new conflicts</label><select aria-label="Sort models" id="sort"><option value="default">Catalog order</option><option value="low">Lowest price</option><option value="high">Highest price</option></select></div><div id="options"></div>${Mt[i]!=null?St("remove","Remove part","link"):""}`);function e(){let t=Zt[i].map((r,s)=>{let o=Mt.slice();o[i]=s;let a=Yn(o,sn),l=a.errors.filter(c=>i===c.a||i===c.b);return{p:r,n:s,result:a,warnings:l}}).filter(r=>(!Je("#fits").checked||!r.warnings.length)&&(r.p.name+" "+_r[i](r.p)).toLowerCase().includes(Je("#search").value.trim().toLowerCase())),n=Je("#sort").value;n!=="default"&&t.sort((r,s)=>(Vi(r.p)-Vi(s.p))*(n==="low"?1:-1)),Je("#options").innerHTML=t.map(({p:r,n:s,result:o,warnings:a})=>{let l=o.cost-Yn(Mt,sn).cost;return'<div class="option">'+St("model"+s,`<div>${Mt[i]===s?"\u2713 ":""}${r.name}<small>${_r[i](r)}</small><small>Build ${Sn(o.cost)} ${l?"("+(l>0?"+":"")+Sn(l)+")":""}${o.load?" \xB7 ~"+o.load+" W":""}${o.cost>on?" \xB7 over budget":""}</small>${fl({errors:a})}</div><b>${Sn(Vi(r))}</b>`,"item "+(Mt[i]===s?"picked":""))+`<button id="inspect${s}" class="inspect" aria-label="Preview ${r.name} in 3D">3D \u2197</button></div>`}).join("")||"<p>No matching models. Try a different search or clear the filter.</p>",t.forEach(({n:r,p:s,result:o,warnings:a})=>it("inspect"+r,()=>{Gi(s.name,`<div id="replica"></div><small>Drag to rotate \xB7 illustrative 3D model</small><p>${_r[i](s)}</p><small>Build total ${Sn(o.cost)}${o.cost>on?" \xB7 over budget":""}</small>${fl({errors:a})}<div class="actions">${St("install","Use for "+Sn(Vi(s)),"primary")}${St("back","Back to list")}</div>`),it("back",()=>ef(i)),it("install",()=>{let l=Mt.slice();l[i]=r,ss(l)});try{jc=sd(Je("#replica"),i,s)}catch{Je("#replica").textContent="3D preview requires WebGL 2."}})),t.forEach(({n:r})=>it("model"+r,()=>{let s=Mt.slice();s[i]=r,ss(s)}))}Je("#search").oninput=Je("#sort").onchange=Je("#fits").onchange=e,e(),Je("#remove")&&it("remove",()=>{let t=Mt.slice();t[i]=null,ss(t)})}function _x(){let i=ls(Mt);Gi("Budget & prices",`<p>Enter store quotes in ${vn}. ECB rates from 24 Dec 2026. Defaults are examples, excluding shipping, tax and software. Edits follow each model.</p><form><label class="item">Budget <input id="budget" type="number" min="0" max="999999999999" step=".01" required value="${Fn.local(on)}"></label>${i.map((e,t)=>e&&i.findIndex(n=>n?.name===e.name)===t?`<label class="item">${e.name}<input id="cost${t}" type="number" min="0" max="999999999999" step=".01" required value="${Fn.local(Vi(e))}"></label>`:"").join("")}<button class="primary">Apply prices</button></form>`),Je("form").onsubmit=e=>{e.preventDefault(),Fn.local(on)!==Je("#budget").valueAsNumber&&(on=Fn.usd(Je("#budget").valueAsNumber)),i.forEach((t,n)=>{let r=Je("#cost"+n);t&&r&&r.valueAsNumber!==Fn.local(Vi(t))&&(sn[t.name]=Fn.usd(r.valueAsNumber))}),zt.close(),xi()}}var qt=(i,e)=>i==null?"\u2014":i+" "+e;function _d(i){let[e,,t,n,,r]=i.parts;return{"Parts total":Sn(i.cost),"Selected extras":i.parts.slice(8).filter(Boolean).length,"Desk setup":Sn(i.parts.reduce((s,o,a)=>s+(as(a)===4&&o?i.prices[o.name]??o.price:0),0)),"CPU cores / threads":e?e.cores+" / "+e.threads:"\u2014","System memory":qt(t?.gb,"GB"),"Video memory":n?.integrated?"Shared":qt(n?.vram,"GB"),"Internal storage":qt(i.storage,"TB"),"Free M.2 SSD slots":i.freeSlots??"\u2014","Estimated load":qt(i.load,"W"),"PSU capacity":qt(r?.capacity,"W"),"Power margin":qt(i.spare,"W"),"GPU vendor PSU target":qt(n?.recommended,"W"),"GPU space left":qt(i.clearance,"mm"),"Cooler space left":qt(i.height,"mm")}}function cl(){let i=Yn(Mt,sn),e=$t&&Yn($t.parts,$t.prices),t=_d(i),n=e&&_d(e),r=(s,o,a)=>`<tr><th scope="row">${s}</th>${e?`<td>${a}</td>`:""}<td class="${e&&o!==a?"changed":""}">${o}</td></tr>`;Gi(e?"Compare builds":"Build report",`<div class="row actions">${St("snapshot",e?"Replace saved build":"Save for comparison","primary")}${e?St("restore","Restore saved"):""}${St("download","Export CSV","link")}</div>
 <p>${Qc(i)} \xB7 ${Sn(Math.abs(on-i.cost))} ${on>=i.cost?"under":"over"} budget</p>${fl(i)}
 <table><thead><tr><th>Measure</th>${e?"<th>Saved</th>":""}<th>Current</th></tr></thead><tbody>${Object.entries(t).map(([s,o])=>r(s,o,n?.[s])).join("")}${i.parts.map((s,o)=>o<8||s||e?.parts[o]?r(Hi[o],s?.name||(o<8?"Missing":"\u2014"),e?.parts[o]?.name||"\u2014"):"").join("")}</tbody></table>
 <p class="fine">Load estimate = CPU allowance (${qt(i.parts[0]?.watts,"W")}) + reference graphics power (${qt(i.parts[3]?.watts,"W")}) + 75 W base + ${i.optionalWatts} W for add-ons and pumps. CPU allowances use AMD package budgets or Intel maximum turbo power. Actual draw depends on settings and workload. GPU maker recommendations are separate.</p>
 <p class="fine">Before buying, verify BIOS support, memory profiles, cooling performance, PSU connectors, mounting hardware and cable space. A 240 mm radiator is modeled on top except in the Q300L, where it reduces front clearance. Check available headers, expansion lanes and fan mounts. Model shapes are illustrative.</p>`),it("snapshot",()=>{$t={parts:Mt.slice(),prices:{...sn}},vd(),xi(),cl()}),e&&it("restore",()=>{ss($t.parts.slice()),sn={...$t.prices},xi()}),it("download",()=>{let s=[["Part","Model","Specification",vn],...i.parts.map((a,l)=>l>=8&&!a?null:[Hi[l],a?.name||"Missing",a?_r[l](a):"",a?Fn.local(Vi(a)):""]).filter(Boolean),[],...Object.entries(t),["Budget "+vn,Fn.local(on)],["ECB 2026-12-24",vn+" per USD",Fn.rate],["Status",Qc(i)],...i.errors.map(a=>["Warning",a.message]),["Notes","Example or custom prices. Estimated load includes 75 W overhead plus applicable add-ons. Verify specifications before purchase."]],o=document.createElement("a");o.download="pc-lab.csv",o.href=URL.createObjectURL(new Blob([s.map(a=>a.map(l=>'"'+String(l).replaceAll('"','""')+'"').join(",")).join(`\r
`)],{type:"text/csv"})),o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),1e3)})}function Md(){let i=Yn(Mt,sn);yd.innerHTML=`<article><div class="row"><h1>Your build</h1><div class="controls"><select id="currency" aria-label="Currency" title="${xd.of(vn)}">${Object.keys(js).map(e=>`<option value="${e}" ${e===vn?"selected":""} title="${xd.of(e)}">${e}</option>`).join("")}</select>${St("reset","Reset","link")}</div></div>
 <div class="row budget">${St("prices",Sn(i.cost)+" / "+Sn(on)+gi("ArrowUpRight"))}<span>${Sn(Math.abs(on-i.cost))} ${i.cost>on?"over":"left"}</span></div>
 <small>${vn} \xB7 Example prices \xB7 ECB 24 Dec 2026. Select total to edit.</small>
 <div class="row verdict"><strong>${Qc(i)}</strong>${is?St("undo","Undo","link"):""}</div>${fl(i)}
 <div class="groups">${ml.map((e,t)=>St("group"+t,e+(t?" \xB7 "+i.parts.filter((n,r)=>n&&as(r)===t).length:""),Qs===t?"selected":"")).join("")}</div>
 <small>${Qs?"Optional add-ons":"Core components"} \xB7 Use 3D \u2197 in the list to inspect a model.</small>
 ${i.parts.map((e,t)=>St("pick"+t,`<span>${ns[t]?.[0]??Hi[t]}</span><b>${e?.name||"Choose model"}</b><span>${e?Sn(Vi(e)):"+"}</span>${gi("ChevronRight")}`,"part "+(Qs===as(t)?"":"off ")+(i.errors.some(n=>[n.a,n.b].includes(t))?"bad":""))).join("")}
 <div class="actions">${St("summary",($t?"Compare builds":"Build report")+gi("ArrowUpRight"),"primary")}${St("saveBuild",$t?"Update saved":"Save build")}${St("startAssembly","Assemble \u2192")}</div></article>`,Je("#metrics").innerHTML=[["Est. load",qt(i.load,"W")],["PSU margin",qt(i.spare,"W")],["GPU space",qt(i.clearance,"mm")],["Cooler space",qt(i.height,"mm")]].map(([e,t])=>`<div>${e}<b>${t}</b></div>`).join(""),Je("#currency").onchange=e=>{vn=e.target.value,Fn=zc(vn),xi()},ml.forEach((e,t)=>it("group"+t,()=>{Qs=t,Md()})),Zt.forEach((e,t)=>it("pick"+t,()=>ef(t))),it("startAssembly",()=>Wi("assembly")),it("prices",_x),it("summary",cl),it("saveBuild",()=>{if($t){cl();return}$t={parts:Mt.slice(),prices:{...sn}},xi(),cl()}),is&&it("undo",()=>{Mt=is.parts,sn=is.prices,is=null,xi()}),it("reset",()=>{Gi("Reset build",St("starter","Restore starter build","item")+St("empty","Remove all parts","item")),it("empty",()=>ss(_i.map(()=>null))),it("starter",()=>ss(_i.slice()))})}var Kc;function xi(){Kc?.(),Kc=null;let i=location.hash==="#assembly";if(document.body.classList.toggle("assembling",i),Je("#workshop").hidden=!i,Je("#assembly").classList.toggle("on",i),i){Je("#learn").classList.remove("on"),Je("#build").classList.remove("on"),Je("#progress").textContent="Assembly",Kc=dd(Mt,Gi,()=>Wi("build"));return}Je("#workshop").replaceChildren(),vd(),document.body.classList.toggle("building",_n),Je("#progress").innerHTML="<span>Index \u2630</span>",Je("#learn").classList.toggle("on",!_n),Je("#build").classList.toggle("on",_n),ns.forEach((e,t)=>{let n=Je("#tag"+t);n.className=(!_n&&yn===t?"active ":"")+(_n&&Mt[t]==null?"missing":""),n.querySelector("span").textContent=_n&&Mt[t]==null?"+":eo(t)}),_n?Md():xx(),hr("select",_n?-1:yn,_n?Mt:_i)}function ul(){zt.open&&zt.close(),_n=location.hash==="#build",xi()}function Wi(i){let e="#"+i;if(location.hash===e)return ul();history.pushState(null,"",e),ul()}window.addEventListener("popstate",ul);it("assembly",()=>Wi("assembly"));it("learn",()=>Wi("learn"));it("build",()=>Wi("build"));it("progress",gx);it("help",()=>{if(document.body.classList.contains("assembling")&&Je("#manual"))return Je("#manual").click();Gi("Using PC Lab","<p>Pick a part below or click it in the tower. Drag to rotate. Isolate pulls one component out for a closer look. The cooler is hidden during most lessons so the CPU is visible.</p><p>Open PC builder at any time to swap parts, set a budget and save a build for comparison. Your work stays in this browser.</p><p>The report explains power estimates and fit checks. Choose Assembly to practice installing your parts. Always check the exact manufacturer specifications before ordering.</p>")});ns.forEach((i,e)=>it("tag"+e,()=>dl(e)));for(let i of["plus","minus","home","assembled"])it(i,()=>hr(i));it("pin",()=>hr("solo"));it("solo",()=>hr("solo"));it("explode",()=>hr("spread"));function tf(){let i=rs.classList.toggle("big");Je("#full").innerHTML=gi(i?"Minimize":"Maximize"),Je("#full").title=i?"Exit expanded view":"Expand view"}it("full",tf);document.onkeydown=i=>{i.key==="Escape"&&!zt.open&&rs.classList.contains("big")&&tf()};ul();document.fonts?.ready.then(()=>hr("redraw"));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lucide/dist/esm/icons/arrow-left.mjs:
lucide/dist/esm/icons/arrow-right.mjs:
lucide/dist/esm/icons/arrow-up-right.mjs:
lucide/dist/esm/icons/chevron-right.mjs:
lucide/dist/esm/icons/maximize.mjs:
lucide/dist/esm/icons/minimize.mjs:
lucide/dist/esm/icons/minus.mjs:
lucide/dist/esm/icons/plus.mjs:
lucide/dist/esm/icons/rotate-3d.mjs:
lucide/dist/esm/icons/rotate-ccw.mjs:
lucide/dist/esm/icons/x.mjs:
lucide/dist/esm/lucide.mjs:
  (**
   * @license lucide v1.96.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
