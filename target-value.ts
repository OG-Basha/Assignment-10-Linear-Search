import {readFileSync} from "node:fs";

const decArray = readFileSync('./unsorted-decimal-array.json', 'utf-8');
export const numbers: number[] = JSON.parse(decArray);

export function findNumber(values: number[], target: number): number | undefined{
    for (let i = 0; i < values.length; i++){
        if(values[i] === target){
            return i;
        }
    }
    return undefined;
}