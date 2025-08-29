// Fungsi untuk menentukan peringkat (ranking) GITS berdasarkan skema Dense Ranking
// Skor lebih tinggi = rangking lebih kecil, skor yang sama = rangking sama

function denseRanking(scores, gitsScores) {
    // Menghilangkan duplikat dan mengurutkan skor pemain secara descending
    let uniqueScores = [...new Set(scores)].sort((a, b) => b - a);
    
    let result = [];
    for (let score of gitsScores) {
        let rank = 1;
        // Cari posisi skor GITS dalam ranking
        while (rank <= uniqueScores.length && score < uniqueScores[rank - 1]) {
            rank++;
        }
        result.push(rank);
    }
    return result;
}

// 3 Input

// input 1
let scores1 = [100, 100, 50, 40, 40, 20, 10];
let gitsScores1 = [5, 25, 50, 120];
console.log("Output:", denseRanking(scores1, gitsScores1)); 

// input 2
let scores2 = [100, 90, 90, 80, 75, 60];
let gitsScores2 = [50, 65, 77, 90, 102];
console.log("Output:", denseRanking(scores2, gitsScores2)); 

// input 3
let scores3 = [200, 150, 150, 100, 50];
let gitsScores3 = [25, 100, 200];
console.log("Output:", denseRanking(scores3, gitsScores3)); 