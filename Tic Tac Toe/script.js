let boxes= document.querySelectorAll(".box"); 
let resetBtn= document.querySelector("#reset-btn");
let msg= document.querySelector(".msg");

let turn0 =true;


const winPatterns=[
        [0,1,2],
        [0,3,6],
        [0,4,8],
        [1,4,7],
        [2,5,8],
        [2,4,6],
        [3,4,5],
        [6,7,8],
];

boxes.forEach((box)=>{
        box.addEventListener("click", ()=>{
                if(turn0){
                        box.innerText="O";
                        box.classList.add("o");
                        turn0=false;
                }else{
                        box.innerText="X";
                        box.classList.add("x");
                        turn0=true;
                }
                box.disabled=true;


                checkWinner();
                if(!msg.classList.contains("hide")){
                        return;
                }
                checkdraw();


        });
});

let showWinner =(winner) => {
        msg.innerText=` ${winner} WON ⋆ `;
        msg.classList.remove("hide");
        disableboxes();
};

const checkWinner= () =>{ 
        for(let pattern of winPatterns){
                let pos0val= boxes[pattern[0]].innerText;
                let pos1val= boxes[pattern[1]].innerText;
                let pos2val= boxes[pattern[2]].innerText;

                if(pos0val !=="" && pos1val !=="" && pos2val !==""){
                        if(pos0val===pos1val && pos1val===pos2val){
                                showWinner(pos0val);


                        }
                        
                }
                
        }

};
const disableboxes=()=>{
        boxes.forEach((box)=>{
                box.disabled=true;

        });

};


const resetbtn=()=>{
        turn0=true;
        msg.classList.add("hide");

        boxes.forEach((box) =>{
                box.innerText=" ";
                box.disabled=false;
                box.classList.remove("x", "o");
        });
};

resetBtn.addEventListener("click", resetbtn);



let showdraw=()=>{
        msg.innerText= "MATCH DRAW ⋆";
        msg.classList.remove("hide");
        disableboxes();
}
const checkdraw=()=>{
        let isdraw=true;
        boxes.forEach((box)=>{
                if(box.innerText===""){
                        isdraw=false;
                }
        });
        if(isdraw){
                showdraw();
        }
}

























