var datas = [
  {
    title: "参加者の職業",
    data: [
      [ 'ソフトウェア開発 (請負・自社運営サービス・自社販売ソフトウェア開発など)',  8 ],
      [ '運用管理 (データセンター運営・顧客用サーバー設定など)', 1 ],
      [ 'Webサイト制作', 2 ],
      [ '情報システム部門 (社内SE・自社業務システム運用など)', 0 ],
      [ 'その他', 2 ]
    ]
  },
  {
    title: "今回のワークショップはご満足いただけましたか？ (5点満点)",
    data: [
      [ '1', 0 ],
      [ '2', 0 ],
      [ '3', 2 ],
      [ '4', 3 ],
      [ '5', 6 ]
    ]
  },
  {
    title: "あなたの職場やチームにこの講座をお勧めできる度合いを教えてください (5点満点)",
    data: [
      [ '1', 0 ],
      [ '2', 1 ],
      [ '3', 3 ],
      [ '4', 4 ],
      [ '5', 3 ]
    ]
  }
]

google.load("visualization", "1", {packages:["corechart"]});
google.setOnLoadCallback(drawChart);

function drawChart() {
  for (var i=0; i<datas.length; i++) {
    var data = google.visualization.arrayToDataTable(
      [[ '設問', '人数' ]].concat(datas[i].data)
    );
    var options = {
      title: datas[i].title,
      is3D: true
    };
    var id = "q" + ("0" + (i+1)).substr(-2) + "chart";
    var elm = document.createElement('div');
    elm.id = id;
    document.getElementById('main').appendChild(elm);
    //var chart = new google.visualization.PieChart(document.getElementById(id));
    var chart = new google.visualization.BarChart(document.getElementById(id));
    chart.draw(data, options);
  }
}
