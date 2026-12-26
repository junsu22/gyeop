export type Layer = "outer" | "inner" | "bottom" | "acc";
export type Product = { id: string; name: string; layer: Layer; image: string; price: number; min: number; max: number; waterproof: boolean; warmth: string; colors: string[]; sizes: string[]; soldOut?: string[]; tone: string; note: string };
export const products: Product[] = [
 { id:"wind-shell", name:"겹 윈드 쉘 자켓", layer:"outer", image:"/images/01-wind-shell-jacket.png", price:148000, min:8,max:19,waterproof:true,warmth:"가벼운 방풍",colors:["차콜","세이지"],sizes:["S","M","L"],soldOut:["세이지-L"],tone:"#d8d7d0",note:"변덕스러운 바람을 가볍게 막아주는 쉘" },
 { id:"cotton-trench", name:"오버사이즈 코튼 트렌치", layer:"outer", image:"/images/02-cotton-trench.png", price:189000,min:10,max:18,waterproof:true,warmth:"생활 방수",colors:["샌드","블랙"],sizes:["M","L"],tone:"#d9cbb4",note:"천천히 흐르는 실루엣의 데일리 트렌치" },
 { id:"merino-knit", name:"메리노 하프집업 니트", layer:"inner", image:"/images/03-merino-halfzip-knit.png",price:89000,min:5,max:16,waterproof:false,warmth:"높음",colors:["오트밀","네이비"],sizes:["S","M","L"],tone:"#d6cdbd",note:"한 겹만으로도 온기를 더하는 메리노 울" },
 { id:"heavy-tee",name:"워시드 헤비 코튼 긴팔티",layer:"inner",image:"/images/04-heavy-cotton-longsleeve.png",price:46000,min:12,max:22,waterproof:false,warmth:"통기 좋음",colors:["화이트","차콜"],sizes:["S","M","L","XL"],tone:"#e0ded8",note:"오래 입은 듯 편안한 탄탄한 코튼" },
 { id:"nylon-pants",name:"나일론 발수 와이드 팬츠",layer:"bottom",image:"/images/05-nylon-wide-pants.png",price:92000,min:8,max:22,waterproof:true,warmth:"가벼움",colors:["블랙","올리브"],sizes:["S","M","L"],tone:"#bec0b3",note:"움직임이 편안한 발수 와이드 핏" },
 { id:"wool-slacks",name:"플리티드 울 블렌드 슬랙스",layer:"bottom",image:"/images/06-wool-slacks.png",price:108000,min:6,max:17,waterproof:false,warmth:"보온 중",colors:["딥그레이","브라운"],sizes:["S","M","L"],tone:"#c6bfb4",note:"정돈된 주름과 포근한 울 블렌드" },
 { id:"reversible-scarf",name:"리버시블 패디드 머플러",layer:"acc",image:"/images/07-padded-muffler.png",price:48000,min:0,max:13,waterproof:false,warmth:"방풍·보온",colors:["버건디","차콜"],sizes:["FREE"],tone:"#a68b87",note:"양면으로 즐기는 가벼운 패딩 머플러" },
 { id:"fold-sacoche",name:"폴딩 워터프루프 사코슈",layer:"acc",image:"/images/08-waterproof-sacoche.png",price:54000,min:-10,max:40,waterproof:true,warmth:"전 기온",colors:["블랙","슬레이트"],sizes:["FREE"],tone:"#a9b4b4",note:"작게 접어 어디든 함께하는 방수 가방" }
];
export const layerNames: Record<Layer,string> = {outer:"아우터",inner:"이너",bottom:"하의",acc:"액세서리"};
