import { Component, signal } from "@angular/core";

interface Character{
    id:number,
    name:string,
    power:number
}

@Component({
    selector:'dragonball-super',
    templateUrl:'./dragonball-super-page.component.html',
    imports: []
})

export class DragonballSuperPageComponent{

    name = signal<string>('')
    power = signal<number>(0)

    characters = signal<Character[]>([
        {id:1, name:'Goku', power:9001},
        {id:2, name:'Vegueta', power:8001},

    ])

    addCharater() {
        if(!this.name() || !this.power() || this.power() <= 0){return}

        const newCharacter:Character ={
            id: this.characters().length +1,
            name: this.name(),
            power: this.power() 
        }

        this.characters.update((list)=>[...list, newCharacter])
        this.resetField()
    }

    resetField(){
        this.name.set('Gohan')
        this.power.set(100)
    }
}