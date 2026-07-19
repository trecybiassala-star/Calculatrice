function calculer(){
    var montant = parseFloat(document.getElementById("montant").value);
    var taux = parseFloat(document.getElementById("taux").value);
    var duree = parseFloat(document.getElementById("duree").value);

    if(isNaN(montant) || isNaN(taux) || isNaN(duree)){
        alert("Veuillez remplir tous les champs");
        return;
    }

    if(montant <= 0 || taux < 0 || duree <= 0){
        alert("Valeurs invalides");
        return;
    }

    if(taux > 20 || duree > 30){
        alert("Taux ou durée trop élevé");
    }

    var n = duree * 12;
    var mensualite;

    if(taux == 0){

        mensualite = montant / n;

    }else{

        var t = (taux / 100) / 12;

        mensualite = montant * ( t / (1 - Math.pow(1 + t , -n)) );

    }

    
    var cout = (mensualite * n) - montant;

    
    document.getElementById("mensualite").innerHTML =
    "Mensualité : " + mensualite.toFixed(2) + " FCFA";

    document.getElementById("cout").innerHTML =
    "Coût total du crédit : " + cout.toFixed(2) + " FCFA";

}


function survol(){

    document.getElementById("btn").style.backgroundColor = "green";

}

function sortie(){

    document.getElementById("btn").style.backgroundColor = "yellow";

}