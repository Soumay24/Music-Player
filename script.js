var arr = [
    {songName:"Tv off",url:"./songs/tv-off.mp3",img:"./image/tv-off.jpg"},
    {songName:"Attention",url:"./songs/Attention.mp3",img:"./image/attention.jpg"},
    {songName:"Sahiba",url:"./songs/sahiba.mp3",img:"./image/sahiba.jpg"},
    {songName:"the night we met",url:"./songs/the-night-we-met.mp3",img:"./image/the-night-we-met.jpg"},
    {songName:"Choo lo",url:"./songs/choo-lo.mp3",img:"./image/choo-lo.jpg"}
]
var allSongs =  document.querySelector("#all-songs")

var audio = new Audio()

var clutter = ""

arr.forEach(function(elem,index){
    clutter += `                <div class="song-card" id=${index}>
                    <div class="part1">
                    <img src=${elem.img} alt="">
                    <h2>${elem.songName}</h2>
                </div>
                <h6>3:40</h6>
            </div>`
})

allSongs.innerHTML = clutter

allSongs.addEventListener("click",function(dets){
    audio.src = arr[dets.target.id].url
    audio.play()
})


