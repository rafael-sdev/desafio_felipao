let RankDoHeroi = 1

do {
    RankDoHeroi += 100

    // compute rank and its XP range boundaries
    let rankString = ""
    let rankMin = 0
    let rankMax = 0

    if (RankDoHeroi > 10000) {
        rankString = "Radiante!!"
        rankMin = 10001
        rankMax = Infinity
    } else if (RankDoHeroi >= 9000) {
        rankString = "Ascendente!!"
        rankMin = 9000
        rankMax = 10000
    } else if (RankDoHeroi >= 8000) {
        rankString = "Platina!!"
        rankMin = 8000
        rankMax = 8999
    } else if (RankDoHeroi >= 7000) {
        rankString = "Ouro!!"
        rankMin = 7000
        rankMax = 7999
    } else if (RankDoHeroi >= 5000) {
        rankString = "Prata!!"
        rankMin = 5000
        rankMax = 6999
    } else if (RankDoHeroi >= 2000) {
        rankString = "Bronze!!"
        rankMin = 2000
        rankMax = 4999
    } else if (RankDoHeroi < 2000) {
        rankString = "Ferro!!"
        rankMin = 0
        rankMax = 1999
    } else {
        rankString = "Sem classificação"
        rankMin = 1000
        rankMax = 1999
    }
    let xpInRank = RankDoHeroi - rankMin
    let xpRange = (rankMax === Infinity) ? "-" : (rankMax - rankMin + 1)

    console.log(`seu nivel atual é ${rankString} — XP: ${RankDoHeroi} (progresso na faixa: ${xpInRank}/${xpRange})`)
} while (RankDoHeroi < 10001)