

class school {
    constructor(text, color) {
        this.text = text,
            this.color = color
        console.log(this);

    }
}

// extends mean new user have access to it's own and extends class values 
// extends set and get extended class value otherwise it sets it's value for variables coming from extended class 
class principal extends school {
    constructor(text, color, price) {
        super(text, color)
        this.price = price
        console.log(this);
    }
}

let s = new school("ahmed", "yellow") // output -> text:"ahmed", color:"yellow"
let a = new principal("ahmed", "red", 10) // output -> text:"ahmed", color:"red"
