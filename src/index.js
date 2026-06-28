const obj = {name: 'мечник', health: 10, level: 2, attack: 80, defence: 40}
const priorityKeys = ["name", "level"]

export default function orderByProps(obj,priorityKeys) {
    const otherKeys = []
    for (let key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key) && !priorityKeys.includes(key)) {
            otherKeys.push(key);
        }
    }
    const sortedOtherKeys = otherKeys.sort()
    const unionKeys = [...priorityKeys, ...sortedOtherKeys]
    return unionKeys.map(key => ({key:key, value:obj[key]}))
}

console.log (orderByProps(obj,priorityKeys))