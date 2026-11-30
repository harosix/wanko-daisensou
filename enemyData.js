export const enemyVariation = {
    // x値はscript側でクラスのインスタンス作成時に直接代入
    snake: {
        name: 'ヘビ',
        image: './images/enemies/heavy.png',
        maxHp: 5,
        atk: 1,
        atkFast: 1000, // 攻撃速度1000デフォルト
        rangeValue: 0, //デフォルト0
        fast: -0.5, // 移動速度0.5デフォルト
        y: -5,
        size: 60,
        layer: {
            width: 60,
            height: 60,
        },
        trait: [],
        dropMoney: 40,
    },
    nezmi: {
        name: 'ネズミ',
        image: './images/enemies/nezmi.png',
        maxHp: 12,
        atk: 1,
        atkFast: 1000,
        rangeValue: 0, //デフォルト0
        fast: -0.5,
        y: -10,
        size: 60,
        layer: {
            width: 60,
            height: 60,
        },
        trait: [],
        dropMoney: 50,
    },
    haiena: {
        name: 'ハイエナ',
        image: './images/enemies/haiena.png',
        maxHp: 15,
        atk: 1,
        atkFast: 800,
        rangeValue: 0, //デフォルト0
        fast: -0.6,
        y: -12,
        size: 70,
        layer: {
            width: 70,
            height: 70,
        },
        trait: [],
        dropMoney: 100,
    },
    //ステージ４～６
    kobura: {
        name: 'コブラ',
        image: './images/enemies/kobura.png',
        maxHp: 40,
        atk: 2,
        atkFast: 1000,
        rangeValue: 0, //デフォルト0
        fast: -0.5,
        y: -8,
        size: 70,
        layer: {
            width: 70,
            height: 70,
        },
        trait: [],
        dropMoney: 100,
    },
    saru: {
        name: 'サル',
        image: './images/enemies/saru.png',
        maxHp: 50,
        atk: 2,
        atkFast: 900,
        rangeValue: 0, //デフォルト0
        fast: -0.7,
        y: -5,
        size: 90,
        layer: {
            width: 90,
            height: 90,
        },
        trait: [],
        dropMoney: 150,
    },
    kani: {
        name: 'カニ',
        image: './images/enemies/kani.png',
        maxHp: 80,
        atk: 1,
        atkFast: 1000,
        rangeValue: 0, //デフォルト0
        fast: -0.5,
        y: -15,
        size: 70,
        layer: {
            width: 70,
            height: 70,
        },
        trait: [],
        dropMoney: 150,
    },
    //ステージ７～９
    washi: {
        name: 'ワシ',
        image: './images/enemies/washi.png',
        maxHp: 30,
        atk: 1,
        atkFast: 800,
        rangeValue: 30, //デフォルト0
        fast: -0.8,
        y: 30,
        size: 80,
        layer: {
            width: 80,
            height: 80,
        },
        trait: ['longRange'],
        dropMoney: 100,
    },
    inoshishi: {
        name: 'イノシシ',
        image: './images/enemies/inoshishi.png',
        maxHp: 45,
        atk: 1,
        atkFast: 900,
        rangeValue: 0, //デフォルト0
        fast: -1.0,
        y: -15,
        size: 70,
        layer: {
            width: 70,
            height: 70,
        },
        trait: ['knockBack'],
        deBuff: {
            knockBack: {
                distance: 20,
                probability: 10,
            },
        },
        dropMoney: 100,
    },
    kuma: {
        name: 'クマ',
        image: './images/enemies/kuma.png',
        maxHp: 60,
        atk: 3,
        atkFast: 1300,
        rangeValue: 0, //デフォルト0
        fast: -0.4,
        y: -10,
        size: 100,
        layer: {
            width: 100,
            height: 100,
        },
        trait: ['areaAttack'],
        attackArea: {
            min: 0,
            max: 20,
        },
        dropMoney: 150,
    },
    //ステージ１０～１２
    plant: {
        name: 'プラント',
        image: './images/enemies/plant.png',
        maxHp: 50,
        atk: 1,
        atkFast: 1000,
        rangeValue: 0, //デフォルト0
        fast: -0.5,
        y: -10,
        size: 75,
        layer: {
            width: 75,
            height: 75,
        },
        trait: ['slowAttack'],
        deBuff: {
            slowAttack: {
                duration: 2000,
                probability: 20,
                atkFastMultiplier: 1.5,
            },
        },
        dropMoney: 100,
    },
    treant: {
        name: 'トレント',
        image: './images/enemies/treant.png',
        maxHp: 70,
        atk: 1,
        atkFast: 1000,
        rangeValue: 0, //デフォルト0
        fast: -0.3,
        y: -10,
        size: 160,
        layer: {
            width: 160,
            height: 160,
        },
        trait: ['areaAttack'],
        attackArea: {
            min: 0,
            max: 20,
        },
        dropMoney: 150,
    },
    koumori: {
        name: 'コウモリ',
        image: './images/enemies/koumori.png',
        maxHp: 50,
        atk: 1,
        atkFast: 950,
        rangeValue: 40, //デフォルト0
        fast: -0.4,
        y: 30,
        size: 60,
        layer: {
            width: 60,
            height: 60,
        },
        trait: ['longRange'],
        dropMoney: 100,
    },
    //ステージ１３～１５
    garagarahebi: {
        name: 'ガラガラヘビ',
        image: './images/enemies/garagarahebi.png',
        maxHp: 55,
        atk: 2,
        atkFast: 1000,
        rangeValue: 0, //デフォルト0
        fast: -0.6,
        y: -10,
        size: 80,
        layer: {
            width: 80,
            height: 80,
        },
        // 噛みつきで一定確率でしびれさせる
        trait: ['stopAttack'],
        deBuff: {
            stopAttack: {
                duration: 1500,
                probability: 20,
            },
        },
        dropMoney: 120,
    },
    hagetaka: {
        name: 'ハゲタカ',
        image: './images/enemies/hagetaka.png',
        maxHp: 45,
        atk: 2,
        atkFast: 1100,
        rangeValue: 30, //デフォルト0
        fast: -0.9,
        y: 35,
        size: 90,
        layer: {
            width: 90,
            height: 90,
        },
        // ワシより硬くて一撃が重い空の敵
        trait: ['longRange'],
        dropMoney: 150,
    },
    otokage: {
        name: 'オオトカゲ',
        image: './images/enemies/otokage.png',
        maxHp: 90,
        atk: 2,
        atkFast: 1300,
        rangeValue: 0, //デフォルト0
        fast: -0.35,
        y: -25,
        size: 110,
        layer: {
            width: 110,
            height: 110,
        },
        // しっぽでまとめてなぎ払う
        trait: ['areaAttack'],
        attackArea: {
            min: 0,
            max: 25,
        },
        dropMoney: 180,
    },
    sasori: {
        name: 'サソリ',
        image: './images/enemies/sasori.png',
        maxHp: 60,
        atk: 2,
        atkFast: 1100,
        rangeValue: 0, //デフォルト0
        fast: -0.5,
        y: -25,
        size: 90,
        layer: {
            width: 90,
            height: 90,
        },
        // 硬い殻でダメージを軽減し、毒で攻撃速度を下げる
        trait: ['damageReduction', 'slowAttack'],
        buff: {
            damageReduction: {
                reductionRate: 25,
            },
        },
        deBuff: {
            slowAttack: {
                duration: 2000,
                probability: 15,
                atkFastMultiplier: 1.5,
            },
        },
        dropMoney: 180,
    },

    // ボスデータ
    // ステージ６ボス
    kingWani: {
        name: 'キングワニ',
        image: './images/boss/kingWani.png',
        maxHp: 300,
        atk: 4,
        atkFast: 1500,
        rangeValue: 0, //デフォルト0
        fast: -0.3,
        y: -45,
        size: 200,
        layer: {
            width: 200,
            height: 200,
        },
        // 遅いが一撃が重い
        trait: [],
        dropMoney: 300,
        isBoss: true,
    },
    // ステージ９ボス
    kingGorira: {
        name: 'キングゴリラ',
        image: './images/boss/kingGorira.png',
        maxHp: 500,
        atk: 5,
        atkFast: 1500,
        rangeValue: 0, //デフォルト0
        fast: -0.35,
        y: -35,
        size: 200,
        layer: {
            width: 200,
            height: 200,
        },
        // 拳でまとめてなぎ払う
        trait: ['areaAttack'],
        attackArea: {
            min: 0,
            max: 30,
        },
        dropMoney: 400,
        isBoss: true,
    },
    // ステージ１２ボス
    kingKumo: {
        name: 'キングクモ',
        image: './images/boss/kingKumo.png',
        maxHp: 550,
        atk: 4,
        atkFast: 1000,
        rangeValue: 40, //デフォルト0
        fast: -0.3,
        y: -35,
        size: 190,
        layer: {
            width: 190,
            height: 190,
        },
        // 後ろから糸を撃ち、確率でしびれさせる
        trait: ['longRange', 'stopAttack'],
        deBuff: {
            stopAttack: {
                duration: 1500,
                probability: 25,
            },
        },
        dropMoney: 450,
        isBoss: true,
    },
    // ステージ１５ボス
    kingTora: {
        name: 'キングトラ',
        image: './images/boss/kingTora.png',
        maxHp: 700,
        atk: 6,
        atkFast: 1100,
        rangeValue: 0, //デフォルト0
        fast: -0.7,
        y: -40,
        size: 200,
        layer: {
            width: 200,
            height: 200,
        },
        // 速く、なぎ払いで押し戻してくる
        trait: ['areaAttack', 'knockBack'],
        attackArea: {
            min: 0,
            max: 25,
        },
        deBuff: {
            knockBack: {
                distance: 30,
                probability: 20,
            },
        },
        dropMoney: 500,
        isBoss: true,
    },
};

// クラスのインスタンス生成の値
// class Enemy extends Character {
//     constructor(name, image, maxHp, atk, atkFast, atkRange, fast, trait, x, y, size, layer, buff, deBuff, attackArea, dropMoney) {
//         super(name, image, maxHp, atk, atkFast, atkRange, fast, trait, x, y, size, layer);
//         this.dropMoney = dropMoney;
//         this.attackX = -10;
//     }

// 敵のクラスインスタンスを生成
// const enemy = new Enemy(enemyObject.name, enemyObject.image,
//     enemyObject.maxHp, enemyObject.atk, enemyObject.atkFast, enemyObject.rangeValue,
//     enemyObject.fast, enemyObject.trait, enemyStartX, enemyObject.y, enemyObject.size, enemyObject.layer, enemyObject.dropMoney);

// objectのキーと値
// snake: {
//     name: 'ヘビー',
//     image: './images/heavy.png',
//     maxHp: 5,
//     atk: 1,
//     atkFast: 1000, // 攻撃速度1000デフォルト
//     rangeValue: 0, //デフォルト0
//     fast: -0.5, // 移動速度0.5デフォルト
//     y: 0, //高低差
//     size: 60, //キャラの大きさ60~65前後が大体デフォルト
//     layer: {
//         width: 60,
//         height: 60,
//     },
//     trait: [],
//     dropMoney: 40,
// },
