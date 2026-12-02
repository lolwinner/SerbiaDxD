const tabla = document.querySelector("#tabla")
const igrac = document.querySelector("#player")
const info = document.querySelector("#info-display")
const width=8
const pocetna= [
rook,knight,bishop,king, queen, bishop,knight, rook,

 pawn,pawn, pawn,pawn, pawn,pawn, pawn,pawn,
   blank1,blank1, blank1,blank1,  blank1,blank1,blank1,blank1,
  blank1,blank1, blank1,blank1,  blank1,blank1,blank1,blank1,
 blank1,blank1, blank1,blank1,  blank1,blank1,blank1,blank1,
 blank1,blank1, blank1,blank1,  blank1,blank1,blank1,blank1,
pawn,pawn,pawn,pawn,pawn,pawn, pawn,pawn,
rook,knight,bishop,king, queen, bishop,knight, rook

]
function napravitablu( ){
	pocetna.forEach((pocetna, id)=> {
const square =		document.createElement('div')
		square.classList.add('square')
		square.innerHTML=pocetna
	
		
		square.setAttribute('square-id',id)
			square.classList.add('white')
		tabla.append(square)
	})
	
}
napravitablu()