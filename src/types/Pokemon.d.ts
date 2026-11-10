export interface NamedAPIResource {
    name: string;
    url: string;
}

export interface PokemonAbility {
    ability: NamedAPIResource;
    is_hidden: boolean;
    slot: number;
}

export interface PokemonPastAbility {
    abilities: {
        ability: NamedAPIResource | null;
        is_hidden: boolean;
        slot: number;
    }[];
    generation: NamedAPIResource;
}

export interface PokemonHeldItem {
    item: NamedAPIResource;
    version_details: {
        rarity: number;
        version: NamedAPIResource;
    }[];
}

export interface PokemonMove {
    move: NamedAPIResource;
    version_group_details: {
        level_learned_at: number;
        move_learn_method: NamedAPIResource;
        order: number | null;
        version_group: NamedAPIResource;
    }[];
}

export interface PokemonSpriteSet {
    back_default?: string | null;
    back_female?: string | null;
    back_gray?: string | null;
    back_gbc?: string | null;
    back_shiny?: string | null;
    back_shiny_female?: string | null;
    back_shiny_transparent?: string | null;
    back_transparent?: string | null;
    back_transparent_gray?: string | null;
    front_default?: string | null;
    front_female?: string | null;
    front_gray?: string | null;
    front_gbc?: string | null;
    front_shiny?: string | null;
    front_shiny_female?: string | null;
    front_shiny_transparent?: string | null;
    front_transparent?: string | null;
    front_transparent_gray?: string | null;
    animated?: PokemonSpriteSet;
    icons?: PokemonSpriteSet;
}

export interface PokemonOtherSprites {
    dream_world?: PokemonSpriteSet;
    home?: PokemonSpriteSet;
    'official-artwork'?: PokemonSpriteSet & {
        versions?: {
            'generation-i'?: {
                'red-and-blue'?: PokemonSpriteSet;
                'red-and-green'?: PokemonSpriteSet;
            };
            'generation-ii'?: {
                'gold-and-silver'?: PokemonSpriteSet;
            };
        };
    };
    showdown?: PokemonSpriteSet;
}

export interface PokemonSpriteVersions {
    'generation-i'?: {
        yellow?: PokemonSpriteSet;
        'red-blue'?: PokemonSpriteSet;
        'red-green-japan'?: PokemonSpriteSet;
    };
    'generation-ii'?: {
        gold?: PokemonSpriteSet;
        silver?: PokemonSpriteSet;
        crystal?: PokemonSpriteSet;
    };
    'generation-iii'?: {
        icons?: PokemonSpriteSet;
        emerald?: PokemonSpriteSet;
        'ruby-sapphire'?: PokemonSpriteSet;
        'firered-leafgreen'?: PokemonSpriteSet;
    };
    'generation-iv'?: {
        icons?: PokemonSpriteSet;
        platinum?: PokemonSpriteSet;
        'diamond-pearl'?: PokemonSpriteSet;
        'heartgold-soulsilver'?: PokemonSpriteSet;
    };
    'generation-v'?: {
        icons?: PokemonSpriteSet;
        'black-white'?: PokemonSpriteSet;
    };
    'generation-vi'?: {
        icons?: PokemonSpriteSet;
        'x-y'?: PokemonSpriteSet;
        'omega-ruby-alpha-sapphire'?: PokemonSpriteSet;
    };
    'generation-vii'?: {
        icons?: PokemonSpriteSet;
        'ultra-sun-ultra-moon'?: PokemonSpriteSet;
        'lets-go-pikachu-lets-go-eevee'?: PokemonSpriteSet;
    };
    'generation-viii'?: {
        'sword-shield'?: PokemonSpriteSet;
        'brilliant-diamond-shining-pearl'?: PokemonSpriteSet;
        'legends-arceus'?: PokemonSpriteSet;
    };
    'generation-ix'?: {
        champions?: PokemonSpriteSet;
        'legends-za'?: PokemonSpriteSet;
        'scarlet-violet'?: PokemonSpriteSet;
    };
}

export interface PokemonSprites extends PokemonSpriteSet {
    other?: PokemonOtherSprites;
    versions?: PokemonSpriteVersions;
}

export interface PokemonStat {
    base_stat: number;
    effort: number;
    stat: NamedAPIResource;
}

export interface PokemonPastStat {
    generation: NamedAPIResource;
    stats: PokemonStat[];
}

export interface PokemonType {
    slot: number;
    type: NamedAPIResource;
}

export interface PokemonPastType {
    generation: NamedAPIResource;
    types: PokemonType[];
}

export interface Pokemon {
    abilities: PokemonAbility[];
    base_experience: number;
    cries: {
        latest: string | null;
        legacy: string | null;
    };
    forms: NamedAPIResource[];
    game_indices: {
        game_index: number;
        version: NamedAPIResource;
    }[];
    height: number;
    held_items: PokemonHeldItem[];
    id: number;
    is_default: boolean;
    location_area_encounters: string;
    moves: PokemonMove[];
    name: string;
    order: number;
    past_abilities: PokemonPastAbility[];
    past_stats: PokemonPastStat[];
    past_types: PokemonPastType[];
    species: NamedAPIResource;
    sprites: PokemonSprites;
    stats: PokemonStat[];
    types: PokemonType[];
    weight: number;
}
