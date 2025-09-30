class limbsystem {
    constructor(end,length,speed,creature) {
        this.creature = creature;
        this.nodes = [];
        for (var i = 0; i < length; i++){
         this.nodes.unshift(node);
         node = node.parent;
         if (!node.issegment){
            this.length =  i+1;
            break;

         }   
        }
        this.hip = this.nodes[0].parent
    }
        update(){
            this.moveto(input.mouse.x, input.mouse.y);
        }
    }
