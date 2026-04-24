/**
 * Setup with the fs modeule in nodejs
 * lets'go from strach
 */
// import ManageFile from "./core.js";

// const manage = new ManageFile()





// // manage.createFolder('jeux')
// manage.openFile('data.txt')
// manage.saveFile('data.txt', 'La joie du monde')






// import {promises as fs} from 'fs'
// import path from 'path'


// export class ManageFile {

//     async openFile(fileTarget){
//         try {
//             const content  = await fs.readFile(fileTarget, 'utf-8');
//             const name = path.basename(fileTarget)
//             return {
//                 name,
//                 target: fileTarget,
//                 contenu: content,
//                 modifie: false
//             }
//         } catch (error) {
//             throw new Error(`Impossible d'ouvrir ${fileTarget}: ${error.message}`)
//         }
//     }


//     async saveFile(fileTarget, content){
//         await fs.writeFile(fileTarget, content, 'utf-8')
//         return true
//     }

//     async listFolder(fileTarget){
//         const folders = await fs.readdir(fileTarget, {withFileTypes:true})
//         return folders.map(e => ({
//             name: folders.name,
//             estDossir: folders.isDirectory(),
//             chemin: path.join(fileTarget, folders.name)
//         }))
//     }


//     async createFolder(fileTarget){
//         await fs.mkdir(fileTarget, {recurcive: true})
//     }
// }















// class Personne {
//     constructor(nom, age){
//         this.nom = nom
//         this.age = age
//     }

//     sePresenter(){
//         console.log(`Bonjour je m'appelle ${this.nom} et j'ai ${this.age} ans`);   
//     }

//     DateNaissance(){
//         const act = new Date();
//         const annnee = act.getFullYear()
//         const age = annnee - this.age

//         console.log(age)       
//     }

// }

// class Etudiant extends Personne {
//     constructor(nom, age, niveau, moyenne){
//         super(nom, age)
//         this.niveau = niveau
//         this.moyenne = moyenne
//     }
//     sePresenter(){
//         super.sePresenter()
//         console.log(`Niveau : ${this.niveau}`);
//         console.log(`Moyenne : ${this.moyenne}`);
        
//     }
// }

// const Iris = new Etudiant('Iris', 22, 'L3', 14.75)
 

// console.log(Iris.sePresenter());






























// class Produit {
//     constructor(nom ,prix, stock){
//         this.nom = nom
//         this.prix = prix
//         this.stock = stock
//     }

//     afficherInfo(){
//         console.log(`Produit: ${this.nom} | Prix: ${this.prix} | Stock: ${this.stock}`);
//     }

//     appliquerRemise(taux){
//         const nouveau_prix = parseFloat(this.prix - ((this.prix * taux)/100).toFixed(2))
//         console.log(nouveau_prix);   
//     }

// }


// class ProduitPerissable extends Produit{
//     constructor(nom, prix, stock, dateExp){
//         super(nom, prix, stock)
//         this.dateExp = dateExp
//     }

//     afficherInfo(){
//         super.afficherInfo()
//         console.log(`Date Expiration : ${this.dateExp}`);
        
//     }
    
// }




// const avocat = new Produit('Avocat', 250, 100)
// const papaye = new Produit('Papaye', 800, 25)
// const yaourt = new ProduitPerissable('Yaourt', 375, 20, '12/05/2025')


// console.log(yaourt.afficherInfo());























// function Produit(nom, prix, stock){
//     this.nom = nom
//     this.prix = prix
//     this.stock = stock
// }

// Produit.prototype.afficherInfo = function(){
//     console.log(`Produit: ${this.nom} | Prix: ${this.prix} | Stock: ${this.stock}`);
    
// }

// Produit.prototype.appliquerRemise = function(taux){
//     const nouveau_prix = parseFloat(this.prix - ((this.prix * taux)/100).toFixed(2))
//     console.log(nouveau_prix);
    
// }



// const banane = new Produit('Banane', 1500, 25)
// const patate = new Produit('Patate', 2700, 55)

// console.log(banane.afficherInfo());
// console.log(banane.appliquerRemise(85));





