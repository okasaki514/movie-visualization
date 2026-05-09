const boxplotSpec = {
  $schema: "https://vega.github.io/schema/vega-lite/v5.json",

  width: 900,
  height: 500,

  data: {
    url: "movies_final.csv",
  },

  params: [
    {
      name: "genreFilter",
      bind: {
        input: "select",
        options: [
          null,
          "Action",
          "Adventure",
          "Animation",
          "Comedy",
          "Crime",
          "Documentary",
          "Drama",
          "Family",
          "Fantasy",
          "Foreign",
          "History",
          "Horror",
          "Music",
          "Mystery",
          "Romance",
          "Science Fiction",
          "Thriller",
          "War",
          "Western",
        ],
        labels: [
          "All Genres",
          "Action",
          "Adventure",
          "Animation",
          "Comedy",
          "Crime",
          "Documentary",
          "Drama",
          "Family",
          "Fantasy",
          "Foreign",
          "History",
          "Horror",
          "Music",
          "Mystery",
          "Romance",
          "Science Fiction",
          "Thriller",
          "War",
          "Western",
        ],
        name: "选择类型：",
      },
    },
  ],

  transform: [
    {
      filter: "genreFilter == null || datum.Genre == genreFilter",
    },
  ],

  mark: {
    type: "boxplot",
    extent: "min-max",
    size: 35,
  },

  encoding: {
    x: {
      field: "Genre",
      type: "nominal",
      sort: "-y",
      title: "电影类型",
    },

    y: {
      field: "Rating",
      type: "quantitative",
      title: "电影评分",
      scale: {
        domain: [0, 10],
      },
    },

    color: {
      field: "Genre",
      type: "nominal",
      title: "Genre",
    },
  },

  config: {
    view: {
      stroke: "transparent",
    },

    axis: {
      labelFontSize: 12,
      titleFontSize: 14,
    },

    mark: {
      tooltip: null,
    },

    background: "#ffffff",
  },
};

const scatterSpec = {
  $schema: "https://vega.github.io/schema/vega-lite/v5.json",

  width: 900,
  height: 500,

  data: {
    url: "movies_final.csv",
  },

  transform: [
    {
      filter: "datum.Budget > 0 && datum.Rating > 0",
    },
    {
      calculate:
        "datum.Rating + (datum.Vote_Count ? (datum.Vote_Count % 5 - 2) * 0.02 : 0)",
      as: "RatingJitter",
    },
  ],

  mark: {
    type: "circle",
    opacity: 0.5,
    stroke: "black",
    strokeWidth: 0.3,
  },

  params: [
    {
      name: "hover",
      select: {
        type: "point",
        on: "mouseover",
        clear: "mouseout",
      },
    },
  ],

  encoding: {
    x: {
      field: "Budget",
      type: "quantitative",
      title: "预算",
      scale: {
        type: "log",
        nice: true,
      },
      axis: {
        format: "~s",
        tickCount: 6,
      },
    },

    y: {
      field: "RatingJitter",
      type: "quantitative",
      title: "电影评分",
      scale: {
        domain: [0, 10],
      },
    },

    size: {
      field: "Vote_Count",
      type: "quantitative",
      title: "Vote Count",
    },

    color: {
      field: "Genre",
      type: "nominal",
      title: "Genre",
      legend: {
        symbolOpacity: 0.6,
        orient: "right",
        padding: 10,
      },
    },

    opacity: {
      condition: {
        param: "hover",
        empty: false,
        value: 1,
      },
      value: 0.6,
    },

    tooltip: [
      {
        field: "Title",
        type: "nominal",
        title: "Movie",
      },
      {
        field: "Genre",
        type: "nominal",
        title: "Genre",
      },
      {
        field: "Rating",
        type: "quantitative",
        title: "Rating",
      },
      {
        field: "Budget",
        type: "quantitative",
        title: "Budget",
      },
      {
        field: "Revenue",
        type: "quantitative",
        title: "Revenue",
      },
      {
        field: "Vote_Count",
        type: "quantitative",
        title: "Votes",
      },
    ],
  },

  config: {
    view: {
      stroke: "transparent",
    },

    axis: {
      labelFontSize: 12,
      titleFontSize: 14,
    },

    background: "#ffffff",
  },
};

// vegaEmbed("#boxplot", boxplotSpec, {
//   tooltip: false,
//   renderer: "svg",
// });

// vegaEmbed("#scatter", scatterSpec, {
//   renderer: "svg",
// });

vegaEmbed("#boxplot", boxplotSpec, {
  tooltip: false,
  renderer: "svg",
  autosize: {
    type: "fit",
    resize: true,
  },
});

vegaEmbed("#scatter", scatterSpec, {
  renderer: "svg",
  autosize: {
    type: "fit",
    resize: true,
  },
});
