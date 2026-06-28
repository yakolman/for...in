import orderByProps from "../index.js"

test ('testing result with default parametres', () => {
    const obj = {name: 'мечник', health: 10, level: 2, attack: 80, defence: 40}
    const priorityKeys = ["name", "level"]
    expect(orderByProps(obj,priorityKeys)).toEqual(
        [
        { key: 'name', value: 'мечник' },
        { key: 'level', value: 2 },
        { key: 'attack', value: 80 },
        { key: 'defence', value: 40 },
        { key: 'health', value: 10 }
        ]
    )
})

test ('testing result with empty priorityKeys', () => {
    const obj = {name: 'мечник', health: 10, level: 2, attack: 80, defence: 40}
    const priorityKeys = []
    expect(orderByProps(obj,priorityKeys)).toEqual(
        [
            { key: 'attack', value: 80 },
            { key: 'defence', value: 40 },
            { key: 'health', value: 10 },
            { key: 'level', value: 2 },
            { key: 'name', value: 'мечник' }
        ]
    )
})

test ('testing result with all keys in priorityKeys', () => {
    const obj = {name: 'мечник', health: 10, level: 2, attack: 80, defence: 40}
    const priorityKeys = ["name", "level", "defence", "attack", "health"]
    expect(orderByProps(obj,priorityKeys)).toEqual(
        [
            { key: 'name', value: 'мечник' },
            { key: 'level', value: 2 },
            { key: 'defence', value: 40 },
            { key: 'attack', value: 80 },
            { key: 'health', value: 10 }
        ]
    )
})

test ('testing result with empty obj', () => {
    const obj = {}
    const priorityKeys = ["name", "level"]
    expect(orderByProps(obj,priorityKeys)).toEqual(
        [
            { key: 'name', value: undefined },
            { key: 'level', value: undefined }
        ]
    )
})

