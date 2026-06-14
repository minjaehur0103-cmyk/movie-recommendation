function searchMovie() {

    let keyword =
        document.getElementById("searchInput").value;

    if(keyword == "") {
        alert("검색어를 입력하세요.");
    }
    else {
        alert(keyword + " 검색 결과를 준비중입니다.");
    }

}

function movieInfo(title) {

    alert(title + " 영화 정보입니다.");

}

function showTime() {

    let now = new Date();

    document.getElementById("time").innerHTML =
        "현재 시간 : " + now.toLocaleString();

}

showTime();