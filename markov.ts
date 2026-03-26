import { create, all, type MathJsInstance } from 'mathjs';

const config = {};
const math: MathJsInstance = create(all, config);

const data = "EEEBBAADEEEBBAADEEBBBAADDDEEBBBAADDDEEBBBAADDDEEBBBAADDDEEBBBAADDDEEBBaDEEBBBAADDDEEBBBAADDDEEBBBAADDDBBAAAAAAACCCGGGDAADAAACCCGGGDAADAAAGCDeGCeDGCDeGCEEBBBAADDDEEBBBAADDDEEBBBAADDDBBAAAAAAACCCGGGDAADAAACCCGGGDAADAAAGCDeGCeDGCDeGCEEEBBAADEEEBBAADEEEBBAADEEBBBBAAdEBBAAAAEBBAAAAEBBAAAAEEBBAAAAACCCGGGDAADAAACCCGGGDAADAAAGCDeGCeDGCDeGCCCCCCCCCCCCDEGCDeGCeDGCDeGCeDGCDeGCeDGCDeGCeD";
// "EEEBBAADEEEBBAADEEBBBAADDDEEBBBAADDDEEBBBAADDDEEBBBAADDDEEBBBAADDDEEBBADEEBBBAADDDEEBBBAADDDEEBBBAADDDBBAAAAAAACCCGGGDAADAAACCCGGGDAADAAAGCDeGCeDGCDeGCEEBBBAADDDEEBBBAADDDEEBBBAADDDBBAAAAAAACCCGGGDAADAAACCCGGGDAADAAAGCDeGCeDGCDeGCEEEBBAADEEEBBAADEEEBBAADEEBBBBAADEBBAAAAEBBAAAAEBBAAAAEEBBAAAAACCCGGGDAADAAACCCGGGDAADAAAGCDeGCeDGCDeGCCCCCCCCCCCCDEGCDeGCeDGCDeGCeDGCDeGCeDGCDeGCeD"

function replace(arr: string[], val: string, nVal: string){
    for (let i = 0; i < arr.length; i++){
        if (arr[i] === val){
            arr[i] = nVal;
        }
    }
}

function chordAnalysis(){
    const map: Map<string, string[] | undefined> = new Map();

    const str: string = "EEEBBAADEEEBBAADEEBBBAADDDEEBBBAADDDEEBBBAADDDEEBBBAADDDEEBBBAADDDEEBBADEEBBBAADDDEEBBBAADDDEEBBBAADDDBBAAAAAAACCCGGGDAADAAACCCGGGDAADAAAGCDeGCeDGCDeGCEEBBBAADDDEEBBBAADDDEEBBBAADDDBBAAAAAAACCCGGGDAADAAACCCGGGDAADAAAGCDeGCeDGCDeGCEEEBBAADEEEBBAADEEEBBAADEEBBBBAADEBBAAAAEBBAAAAEBBAAAAEEBBAAAAACCCGGGDAADAAACCCGGGDAADAAAGCDeGCeDGCDeGCCCCCCCCCCCCDEGCDeGCeDGCDeGCeDGCDeGCeDGCDeGCeD";
    const arr: string[] = str.split('');
    replace(arr, "e", "Em");

    for (let i = 0; i < arr.length-1; i++){
        let currChord: string = arr[i];

        if (!map.has(currChord)){
            const sArr: string[] = [];
            map.set(currChord, sArr);
        }
        let subArr: string[] | undefined = map.get(currChord);
        subArr?.push(arr[i+1]);
        map.set(currChord, subArr);
    }

    let uniqueChords: number = 0;

    for (const key of map.keys()) {
        uniqueChords++;
        const numMap: Map<string, number> = new Map();
        let currArr: string[] = map.get(key) ?? [];
        for (let i = 0; i < currArr?.length; i++){
            let sArr: number = numMap.get(currArr[i]) ?? 0;
            numMap.set(currArr[i], sArr + 1); 
        }
        for (const nKey of numMap.keys()){
            console.log(key + " to " + nKey + ": " + numMap.get(nKey) + " | Probability: " + (numMap.get(nKey) / (arr.length - 1)));
        }
    }

    console.log("Number of unique chords: " + uniqueChords);
    console.log("Total Chord Transitions: " + (arr.length - 1));

}

const matrix = math.matrix([[0.625, 0.25,0,0.125,0,0,0],[0, 0.61,0,0.03,0.36,0,0],[0.12,0,0.47,0,0,0,0.41],[0.34,0,0.16,0.31,0,0.1,0.09],[0.07, 0,0.04,0.37,0.52,0,0],[0,0,0.41,0.59,0,0,0],[0.08,0,0.16,0.16,0.02,0.26,0.32]])
const initVector = math.matrix([0,0,0,0,1,0,0])
const identity = math.matrix([[1,0,0,0,0,0,0],[0,1,0,0,0,0,0],[0,0,1,0,0,0,0],[0,0,0,1,0,0,0],[0,0,0,0,1,0,0],[0,0,0,0,0,1,0],[0,0,0,0,0,0,1]]);

function matrixMult(){
    let mult = math.multiply(initVector, matrix);
    console.log("s_" + "1 (after inital): " + mult);
    for(let i = 2; i <= 5; i++){
        console.log("s_" + i + ": " + math.multiply(mult, matrix));
        mult = math.multiply(mult, matrix);
    }
}


chordAnalysis()
matrixMult();

console.log(math.subtract(identity, matrix));
