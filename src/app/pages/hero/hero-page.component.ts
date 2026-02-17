import { Component, computed, signal } from "@angular/core";
import {UpperCasePipe} from "@angular/common";


@Component({
    imports:[UpperCasePipe],
    templateUrl: './hero-page.component.html',
})


export class HeroPageComponent{
    name = signal<string>('Iroman')
    age = signal<number>(45)

    heroDescription = computed(()=>{
        return `${this.name()} -  ${this.age()} años computados`
    })

    // capitalizedName = computed(()=>{
    //     return `${this.name().toUpperCase()}`
    // })

    capitalizedName = computed(()=> this.name().toUpperCase())

    // getHeroDescription(){
    //    return `${this.name()} -  ${this.age()} años`
    // }

    changeHero(){
        this.name.set('Spiderman')
        this.age.set(22)
    }

    resetForm(){
        this.name.set('Iroman')
        this.age.set(45)
    }

    chageAge(){
        this.age.set(60)
    }

}