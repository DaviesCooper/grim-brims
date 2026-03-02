export enum HatType {
    // Classic cowboy
    Cowboy,
    Stetson,
    TenGallon,
    WornCowboy,
    // Outlaws & bandits
    Outlaw,
    Desperado,
    MaskedOutlaw,
    Bandit,
    // Bandanas & wraps
    Bandana,
    BandanaMask,
    BandanaNeck,
    Headwrap,
    // Bonnets & pioneer
    Bonnet,
    SunBonnet,
    PrairieBonnet,
    Pioneer,
    // Lawmen
    Sheriff,
    Deputy,
    Marshal,
    Posse,
    // Gambling & saloon
    Gambler,
    Derby,
    Saloon,
    // Vaquero & charro
    Vaquero,
    Charro,
    Sombrero,
    // Ranch & trail
    Cattleman,
    Rancher,
    TrailBoss,
    Drover,
    Wrangler,
    // Bounty & tracking
    BountyHunter,
    Tracker,
    Gunslinger,
    // Prospector & miner
    Prospector,
    Miner,
    GoldRush,
    // More western
    Drifter,
    Homesteader,
    Showman,
    Railroad,
    Preacher,
    Cavalry,
    Scout,
    Stagecoach,
}

export interface HatTypeData {
    name: string;
    mass: number;
    length: number;
    weight: number;
}

export const HatTypeData: Record<HatType, HatTypeData> = {
    [HatType.Cowboy]: {
        name: "Cowboy",
        mass: 1,
        length: 1,
        weight: 1.5,
    },
    [HatType.Stetson]: {
        name: "Stetson",
        mass: 1.1,
        length: 1.2,
        weight: 1.4,
    },
    [HatType.TenGallon]: {
        name: "Ten Gallon",
        mass: 1.3,
        length: 1.25,
        weight: 1.2,
    },
    [HatType.WornCowboy]: {
        name: "Worn Cowboy",
        mass: 0.9,
        length: 0.95,
        weight: 1.3,
    },
    [HatType.Outlaw]: {
        name: "Outlaw",
        mass: 1.05,
        length: 1.1,
        weight: 1.1,
    },
    [HatType.Desperado]: {
        name: "Desperado",
        mass: 1.05,
        length: 1.05,
        weight: 1.0,
    },
    [HatType.MaskedOutlaw]: {
        name: "Masked Outlaw",
        mass: 1.1,
        length: 1,
        weight: 0.5,
    },
    [HatType.Bandit]: {
        name: "Bandit",
        mass: 1,
        length: 1.05,
        weight: 1.05,
    },
    [HatType.Bandana]: {
        name: "Bandana",
        mass: 0.3,
        length: 0.5,
        weight: 1.4,
    },
    [HatType.BandanaMask]: {
        name: "Bandana Mask",
        mass: 0.4,
        length: 0.6,
        weight: 1.1,
    },
    [HatType.BandanaNeck]: {
        name: "Bandana Neck",
        mass: 0.35,
        length: 0.5,
        weight: 1.0,
    },
    [HatType.Headwrap]: {
        name: "Headwrap",
        mass: 0.4,
        length: 0.7,
        weight: 0.5,
    },
    [HatType.Bonnet]: {
        name: "Bonnet",
        mass: 0.6,
        length: 0.9,
        weight: 1.0,
    },
    [HatType.SunBonnet]: {
        name: "Sun Bonnet",
        mass: 0.7,
        length: 1.1,
        weight: 1.1,
    },
    [HatType.PrairieBonnet]: {
        name: "Prairie Bonnet",
        mass: 0.65,
        length: 1.05,
        weight: 0.5,
    },
    [HatType.Pioneer]: {
        name: "Pioneer",
        mass: 0.95,
        length: 1,
        weight: 0.5,
    },
    [HatType.Sheriff]: {
        name: "Sheriff",
        mass: 1.15,
        length: 1.15,
        weight: 1.2,
    },
    [HatType.Deputy]: {
        name: "Deputy",
        mass: 1.05,
        length: 1.05,
        weight: 1.1,
    },
    [HatType.Marshal]: {
        name: "Marshal",
        mass: 1.2,
        length: 1.2,
        weight: 0.25,
    },
    [HatType.Posse]: {
        name: "Posse",
        mass: 1,
        length: 1.1,
        weight: 0.5,
    },
    [HatType.Gambler]: {
        name: "Gambler",
        mass: 0.85,
        length: 0.9,
        weight: 1.0,
    },
    [HatType.Derby]: {
        name: "Derby",
        mass: 0.9,
        length: 0.85,
        weight: 1.0,
    },
    [HatType.Saloon]: {
        name: "Saloon",
        mass: 0.95,
        length: 1,
        weight: 0.5,
    },
    [HatType.Vaquero]: {
        name: "Vaquero",
        mass: 1.1,
        length: 1.15,
        weight: 0.5,
    },
    [HatType.Charro]: {
        name: "Charro",
        mass: 1.25,
        length: 1.2,
        weight: 0.05,
    },
    [HatType.Sombrero]: {
        name: "Sombrero",
        mass: 1.4,
        length: 1.5,
        weight: 1.1,
    },
    [HatType.Cattleman]: {
        name: "Cattleman",
        mass: 1.05,
        length: 1.1,
        weight: 1.25,
    },
    [HatType.Rancher]: {
        name: "Rancher",
        mass: 1.1,
        length: 1.1,
        weight: 1.15,
    },
    [HatType.TrailBoss]: {
        name: "Trail Boss",
        mass: 1.15,
        length: 1.2,
        weight: 0.5,
    },
    [HatType.Drover]: {
        name: "Drover",
        mass: 1,
        length: 1.05,
        weight: 1.1,
    },
    [HatType.Wrangler]: {
        name: "Wrangler",
        mass: 1,
        length: 1,
        weight: 1.2,
    },
    [HatType.BountyHunter]: {
        name: "Bounty Hunter",
        mass: 1.1,
        length: 1.1,
        weight: 0.5,
    },
    [HatType.Tracker]: {
        name: "Tracker",
        mass: 0.95,
        length: 1,
        weight: 0.95,
    },
    [HatType.Gunslinger]: {
        name: "Gunslinger",
        mass: 1.05,
        length: 1.05,
        weight: 1.0,
    },
    [HatType.Prospector]: {
        name: "Prospector",
        mass: 0.9,
        length: 1,
        weight: 0.5,
    },
    [HatType.Miner]: {
        name: "Miner",
        mass: 1.2,
        length: 0.9,
        weight: 0.5,
    },
    [HatType.GoldRush]: {
        name: "Gold Rush",
        mass: 0.95,
        length: 1.05,
        weight: 0.25,
    },
    [HatType.Drifter]: {
        name: "Drifter",
        mass: 0.85,
        length: 0.95,
        weight: 1.05,
    },
    [HatType.Homesteader]: {
        name: "Homesteader",
        mass: 0.95,
        length: 1,
        weight: 0.95,
    },
    [HatType.Showman]: {
        name: "Showman",
        mass: 1.15,
        length: 1.25,
        weight: 0.05,
    },
    [HatType.Railroad]: {
        name: "Railroad",
        mass: 1,
        length: 1,
        weight: 0.5,
    },
    [HatType.Preacher]: {
        name: "Preacher",
        mass: 0.95,
        length: 1.05,
        weight: 0.25,
    },
    [HatType.Cavalry]: {
        name: "Cavalry",
        mass: 1.1,
        length: 1.1,
        weight: 0.5,
    },
    [HatType.Scout]: {
        name: "Scout",
        mass: 0.9,
        length: 1,
        weight: 0.95,
    },
    [HatType.Stagecoach]: {
        name: "Stagecoach",
        mass: 1.05,
        length: 1.1,
        weight: 0.5,
    },
}
