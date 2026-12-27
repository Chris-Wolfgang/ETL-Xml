window.BENCHMARK_DATA = {
  "lastUpdate": 1798345249499,
  "repoUrl": "https://github.com/Chris-Wolfgang/ETL-Xml",
  "entries": {
    "Xml shadow workloads": [
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "67bbad3064c6f79c123b8a64da9cff6f9d31a344",
          "message": "Merge pull request #248 from Chris-Wolfgang/fix/189-gitleaks-arm64\n\nfix(scripts): select gitleaks arch for Linux arm64 in build-pr.ps1",
          "timestamp": "2026-08-12T02:54:27Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/67bbad3064c6f79c123b8a64da9cff6f9d31a344"
        },
        "date": 1786509616209,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1771856.310546875,
            "unit": "ns",
            "range": "± 7853.767063628813"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 855083.7141927084,
            "unit": "ns",
            "range": "± 4105.053984834902"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2782067.484375,
            "unit": "ns",
            "range": "± 113035.33223287351"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 29314966.75,
            "unit": "ns",
            "range": "± 696917.5322120707"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 185599866.11111107,
            "unit": "ns",
            "range": "± 912382.7550110673"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 83314087.33333333,
            "unit": "ns",
            "range": "± 1572240.9643144982"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 270550587,
            "unit": "ns",
            "range": "± 2305410.1474809204"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 2933534658.6666665,
            "unit": "ns",
            "range": "± 6751449.045007623"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4bf605669cbfc2c7a5c59f1f5c4b35166d8ee712",
          "message": "Merge pull request #262 from Chris-Wolfgang/fix/inspectcode-real-findings\n\nfix: resolve InspectCode findings that were previously suppressed, not fixed",
          "timestamp": "2026-08-13T02:13:24Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/4bf605669cbfc2c7a5c59f1f5c4b35166d8ee712"
        },
        "date": 1786596165305,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1789575.4915364583,
            "unit": "ns",
            "range": "± 22172.4037878224"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 900049.765625,
            "unit": "ns",
            "range": "± 11590.385477723403"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2903758.3411458335,
            "unit": "ns",
            "range": "± 49261.470811738116"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 31092683.25,
            "unit": "ns",
            "range": "± 5165961.044801593"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 184335045.7777778,
            "unit": "ns",
            "range": "± 323329.95686318085"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 91873597.66666667,
            "unit": "ns",
            "range": "± 2068823.0170459445"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 279828401,
            "unit": "ns",
            "range": "± 2781656.8285746537"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 2924075152.6666665,
            "unit": "ns",
            "range": "± 4247624.781432599"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "fc2b880d8fb41428aa74f65e9ba94669cbbc697c",
          "message": "Merge pull request #268 from Chris-Wolfgang/vNext\n\nRelease 0.8.0",
          "timestamp": "2026-08-13T20:40:08Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/fc2b880d8fb41428aa74f65e9ba94669cbbc697c"
        },
        "date": 1786682410012,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1809265.2252604167,
            "unit": "ns",
            "range": "± 10081.135680357029"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 876289.2333984375,
            "unit": "ns",
            "range": "± 6415.330734171567"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2837379.5052083335,
            "unit": "ns",
            "range": "± 194039.66306563732"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 30646121.416666668,
            "unit": "ns",
            "range": "± 1358326.805719456"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 183235620.44444442,
            "unit": "ns",
            "range": "± 314694.05908037897"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 88571837.05555554,
            "unit": "ns",
            "range": "± 125161.25748102802"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 276893626,
            "unit": "ns",
            "range": "± 1104260.7530302794"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 2924792737,
            "unit": "ns",
            "range": "± 2455249.2544462774"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "653a677784fea378db6a06dfc7a65594c3e95c74",
          "message": "Merge pull request #269 from Chris-Wolfgang/chore/baseline-0.8.0\n\nchore(release): advance PackageValidation baseline to 0.8.0",
          "timestamp": "2026-08-14T19:18:25Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/653a677784fea378db6a06dfc7a65594c3e95c74"
        },
        "date": 1786767283121,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1833782.1770833333,
            "unit": "ns",
            "range": "± 1437.780200971163"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 854208.9490559896,
            "unit": "ns",
            "range": "± 6972.433376630059"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2907127.8854166665,
            "unit": "ns",
            "range": "± 59582.69130501545"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 29674654.166666668,
            "unit": "ns",
            "range": "± 415112.6649556519"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 186729792.7777778,
            "unit": "ns",
            "range": "± 2343096.9507007794"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 83460061.33333333,
            "unit": "ns",
            "range": "± 586308.3276379275"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 277648600,
            "unit": "ns",
            "range": "± 2621798.8565252293"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 3012310168,
            "unit": "ns",
            "range": "± 1656601.1598622645"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49fa24dc40bfcae06fac6cf9b7f4f52ba4075798",
          "message": "Merge pull request #271 from Chris-Wolfgang/maint/publicapi-analyzer-condition\n\nGate PublicApiAnalyzers on Exists('PublicAPI.*.txt') - parity with repo-template@623211a",
          "timestamp": "2026-08-20T01:48:39Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/49fa24dc40bfcae06fac6cf9b7f4f52ba4075798"
        },
        "date": 1787199545398,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1836915.9153645833,
            "unit": "ns",
            "range": "± 14021.28200177768"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 875330.7298177084,
            "unit": "ns",
            "range": "± 7777.422798199207"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2858982.9505208335,
            "unit": "ns",
            "range": "± 103652.86523563977"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 28559076.8125,
            "unit": "ns",
            "range": "± 92602.04066300132"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 187398852,
            "unit": "ns",
            "range": "± 652041.9452052145"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 90400789.66666667,
            "unit": "ns",
            "range": "± 1365196.9652798579"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 273971821.3333333,
            "unit": "ns",
            "range": "± 1646707.9079303448"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 2949012157,
            "unit": "ns",
            "range": "± 1739891.9569536494"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d42fcbaec4072c0aa4d06cf1b9608f7ec4764080",
          "message": "Merge pull request #276 from Chris-Wolfgang/fix/inspectcode-publicapi-gate\n\nfix: replace UnusedAutoPropertyAccessor.Global silence with per-site attributes",
          "timestamp": "2026-08-21T01:16:29Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/d42fcbaec4072c0aa4d06cf1b9608f7ec4764080"
        },
        "date": 1787285998071,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1471433.4583333333,
            "unit": "ns",
            "range": "± 19339.79071019466"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 673440.95703125,
            "unit": "ns",
            "range": "± 5940.098562072473"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2218378.5755208335,
            "unit": "ns",
            "range": "± 50993.57473152612"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 22917333.885416668,
            "unit": "ns",
            "range": "± 37702.10490483533"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 149096253.83333334,
            "unit": "ns",
            "range": "± 4886977.016408458"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 66388774.833333336,
            "unit": "ns",
            "range": "± 192017.08999470974"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 218071256.33333334,
            "unit": "ns",
            "range": "± 1124870.0114138005"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 2371345112,
            "unit": "ns",
            "range": "± 2774790.3419611724"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "60fae5bae3b685a392dbbb551c7ce40a962a3e79",
          "message": "Merge pull request #278 from Chris-Wolfgang/chore/baseline-0.8.1\n\nchore(release): advance PackageValidation baseline to 0.8.1",
          "timestamp": "2026-08-21T18:17:40Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/60fae5bae3b685a392dbbb551c7ce40a962a3e79"
        },
        "date": 1787372235888,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1853641.26171875,
            "unit": "ns",
            "range": "± 46463.75910602"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 897489.4440104166,
            "unit": "ns",
            "range": "± 4593.677791870329"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2864059.3125,
            "unit": "ns",
            "range": "± 120503.34128986721"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 28456292.71875,
            "unit": "ns",
            "range": "± 18650.7108655418"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 189053023.66666666,
            "unit": "ns",
            "range": "± 1141019.105059053"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 89366184.16666667,
            "unit": "ns",
            "range": "± 1288890.301004059"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 276184599.3333333,
            "unit": "ns",
            "range": "± 1582370.1452673243"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 2912209189,
            "unit": "ns",
            "range": "± 6983712.139012676"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "60fae5bae3b685a392dbbb551c7ce40a962a3e79",
          "message": "Merge pull request #278 from Chris-Wolfgang/chore/baseline-0.8.1\n\nchore(release): advance PackageValidation baseline to 0.8.1",
          "timestamp": "2026-08-21T18:17:40Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/60fae5bae3b685a392dbbb551c7ce40a962a3e79"
        },
        "date": 1787458750668,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1804508.4622395833,
            "unit": "ns",
            "range": "± 2332.8827954256603"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 941146.9886067709,
            "unit": "ns",
            "range": "± 12657.762386746332"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2970789.5833333335,
            "unit": "ns",
            "range": "± 52095.0212092206"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 28966766.541666668,
            "unit": "ns",
            "range": "± 158869.17912380002"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 185655531,
            "unit": "ns",
            "range": "± 2888816.826473799"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 92153518.66666667,
            "unit": "ns",
            "range": "± 1527386.7362472687"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 280545546.6666667,
            "unit": "ns",
            "range": "± 1451680.8473160805"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 2980853504.3333335,
            "unit": "ns",
            "range": "± 4936337.067796053"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "60fae5bae3b685a392dbbb551c7ce40a962a3e79",
          "message": "Merge pull request #278 from Chris-Wolfgang/chore/baseline-0.8.1\n\nchore(release): advance PackageValidation baseline to 0.8.1",
          "timestamp": "2026-08-21T18:17:40Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/60fae5bae3b685a392dbbb551c7ce40a962a3e79"
        },
        "date": 1787545331949,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1864886.8186848958,
            "unit": "ns",
            "range": "± 8444.34753954791"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 861298.5777994791,
            "unit": "ns",
            "range": "± 8881.329197735682"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2802164.78125,
            "unit": "ns",
            "range": "± 113380.37075416883"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 28922622.791666668,
            "unit": "ns",
            "range": "± 440273.1778143946"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 196691787.44444442,
            "unit": "ns",
            "range": "± 190723.38628097577"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 88450034.83333333,
            "unit": "ns",
            "range": "± 471491.55521979753"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 278032164,
            "unit": "ns",
            "range": "± 2208950.7925861543"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 2996282489.3333335,
            "unit": "ns",
            "range": "± 1659688.2166920186"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "60fae5bae3b685a392dbbb551c7ce40a962a3e79",
          "message": "Merge pull request #278 from Chris-Wolfgang/chore/baseline-0.8.1\n\nchore(release): advance PackageValidation baseline to 0.8.1",
          "timestamp": "2026-08-21T18:17:40Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/60fae5bae3b685a392dbbb551c7ce40a962a3e79"
        },
        "date": 1787631566295,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1799250.375,
            "unit": "ns",
            "range": "± 2926.109806548517"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 862372.9280598959,
            "unit": "ns",
            "range": "± 14929.277531027494"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2801270.4427083335,
            "unit": "ns",
            "range": "± 122195.85702102832"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 28716205.833333332,
            "unit": "ns",
            "range": "± 24158.45562885631"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 186966376,
            "unit": "ns",
            "range": "± 719541.3968040794"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 84272722.6111111,
            "unit": "ns",
            "range": "± 275665.46778182115"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 270987683.3333333,
            "unit": "ns",
            "range": "± 2519076.3831476676"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 2957668509.3333335,
            "unit": "ns",
            "range": "± 10690735.287084343"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "60fae5bae3b685a392dbbb551c7ce40a962a3e79",
          "message": "Merge pull request #278 from Chris-Wolfgang/chore/baseline-0.8.1\n\nchore(release): advance PackageValidation baseline to 0.8.1",
          "timestamp": "2026-08-21T18:17:40Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/60fae5bae3b685a392dbbb551c7ce40a962a3e79"
        },
        "date": 1787717977378,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1756439.0201822917,
            "unit": "ns",
            "range": "± 6785.966185743351"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 858036.0201822916,
            "unit": "ns",
            "range": "± 8720.838994805135"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2935812.9036458335,
            "unit": "ns",
            "range": "± 95001.07453311703"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 27943575.833333332,
            "unit": "ns",
            "range": "± 81820.56584127406"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 180957451,
            "unit": "ns",
            "range": "± 333674.2264256838"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 87980747.66666667,
            "unit": "ns",
            "range": "± 745000.7710322073"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 280566944.3333333,
            "unit": "ns",
            "range": "± 2494361.6680027246"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 2922892923.6666665,
            "unit": "ns",
            "range": "± 9453087.855652053"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "60fae5bae3b685a392dbbb551c7ce40a962a3e79",
          "message": "Merge pull request #278 from Chris-Wolfgang/chore/baseline-0.8.1\n\nchore(release): advance PackageValidation baseline to 0.8.1",
          "timestamp": "2026-08-21T18:17:40Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/60fae5bae3b685a392dbbb551c7ce40a962a3e79"
        },
        "date": 1787811311108,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1828450.9186197917,
            "unit": "ns",
            "range": "± 9722.90504882781"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 890442.1761067709,
            "unit": "ns",
            "range": "± 12266.799221219611"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2941386.7604166665,
            "unit": "ns",
            "range": "± 81402.47175494599"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 29014420.625,
            "unit": "ns",
            "range": "± 9824.504956665995"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 188717667.44444442,
            "unit": "ns",
            "range": "± 120362.84253241241"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 88113369.22222222,
            "unit": "ns",
            "range": "± 754414.5421489532"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 278087612,
            "unit": "ns",
            "range": "± 1794825.2305648036"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 3002874669.3333335,
            "unit": "ns",
            "range": "± 796816.765047858"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "60fae5bae3b685a392dbbb551c7ce40a962a3e79",
          "message": "Merge pull request #278 from Chris-Wolfgang/chore/baseline-0.8.1\n\nchore(release): advance PackageValidation baseline to 0.8.1",
          "timestamp": "2026-08-21T18:17:40Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/60fae5bae3b685a392dbbb551c7ce40a962a3e79"
        },
        "date": 1787899357878,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1438165.1451822917,
            "unit": "ns",
            "range": "± 7189.724681284885"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 697564.5735677084,
            "unit": "ns",
            "range": "± 4337.0294081511665"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2643549.7447916665,
            "unit": "ns",
            "range": "± 305821.5464336504"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 22870099.208333332,
            "unit": "ns",
            "range": "± 25410.155583384567"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 146913162.58333334,
            "unit": "ns",
            "range": "± 1128850.4786393694"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 67452711.88888888,
            "unit": "ns",
            "range": "± 509015.0927227894"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 220165983.16666666,
            "unit": "ns",
            "range": "± 1530127.3960668547"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 2362944068,
            "unit": "ns",
            "range": "± 3058158.97333739"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a55cd59e4f30de51fcbcd250d917b4633d7e6e24",
          "message": "Merge pull request #287 from Chris-Wolfgang/dependabot/github_actions/github-actions-2390256866\n\nchore(deps): bump the github-actions group across 1 directory with 4 updates",
          "timestamp": "2026-09-05T15:37:20Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/a55cd59e4f30de51fcbcd250d917b4633d7e6e24"
        },
        "date": 1788668477421,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1613407.744140625,
            "unit": "ns",
            "range": "± 16412.344038075662"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 833936.7083333334,
            "unit": "ns",
            "range": "± 34601.143976641695"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2765971.640625,
            "unit": "ns",
            "range": "± 110955.2438536406"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 25604610.979166668,
            "unit": "ns",
            "range": "± 282995.1488635573"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 161934984.41666666,
            "unit": "ns",
            "range": "± 891087.1348810863"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 82809575.61904761,
            "unit": "ns",
            "range": "± 2718079.4619316086"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 249967553.66666666,
            "unit": "ns",
            "range": "± 8489067.84910018"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 2582145727.3333335,
            "unit": "ns",
            "range": "± 1891228.9375129424"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a55cd59e4f30de51fcbcd250d917b4633d7e6e24",
          "message": "Merge pull request #287 from Chris-Wolfgang/dependabot/github_actions/github-actions-2390256866\n\nchore(deps): bump the github-actions group across 1 directory with 4 updates",
          "timestamp": "2026-09-05T15:37:20Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/a55cd59e4f30de51fcbcd250d917b4633d7e6e24"
        },
        "date": 1788755103610,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1903316.9720052083,
            "unit": "ns",
            "range": "± 5277.54064279854"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 1006397.0813802084,
            "unit": "ns",
            "range": "± 27489.493806627903"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 3028075.4453125,
            "unit": "ns",
            "range": "± 164326.54827666673"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 29388974.104166668,
            "unit": "ns",
            "range": "± 270004.19016084983"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 188940372.66666666,
            "unit": "ns",
            "range": "± 959156.101434368"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 92177958.83333333,
            "unit": "ns",
            "range": "± 597881.0176657921"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 288217062.3333333,
            "unit": "ns",
            "range": "± 12106520.52520105"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 3005478586.3333335,
            "unit": "ns",
            "range": "± 18951222.64238274"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a55cd59e4f30de51fcbcd250d917b4633d7e6e24",
          "message": "Merge pull request #287 from Chris-Wolfgang/dependabot/github_actions/github-actions-2390256866\n\nchore(deps): bump the github-actions group across 1 directory with 4 updates",
          "timestamp": "2026-09-05T15:37:20Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/a55cd59e4f30de51fcbcd250d917b4633d7e6e24"
        },
        "date": 1788841297253,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1903044.1243489583,
            "unit": "ns",
            "range": "± 47406.22943623482"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 894032.7962239584,
            "unit": "ns",
            "range": "± 28386.14040553399"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2760910.0065104165,
            "unit": "ns",
            "range": "± 34530.25798310757"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 30138266.833333332,
            "unit": "ns",
            "range": "± 644883.4836166789"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 189017836,
            "unit": "ns",
            "range": "± 184360.98473767022"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 83233164,
            "unit": "ns",
            "range": "± 815603.3099260019"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 276258787.6666667,
            "unit": "ns",
            "range": "± 1795931.082542516"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 3040558905,
            "unit": "ns",
            "range": "± 21059878.666417595"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a55cd59e4f30de51fcbcd250d917b4633d7e6e24",
          "message": "Merge pull request #287 from Chris-Wolfgang/dependabot/github_actions/github-actions-2390256866\n\nchore(deps): bump the github-actions group across 1 directory with 4 updates",
          "timestamp": "2026-09-05T15:37:20Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/a55cd59e4f30de51fcbcd250d917b4633d7e6e24"
        },
        "date": 1788927719146,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1401839.1106770833,
            "unit": "ns",
            "range": "± 6189.775798318552"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 665267.6155598959,
            "unit": "ns",
            "range": "± 10798.735100475918"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2547434.0364583335,
            "unit": "ns",
            "range": "± 225579.9336010052"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 22415731.53125,
            "unit": "ns",
            "range": "± 101262.04250677326"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 144262273.75,
            "unit": "ns",
            "range": "± 1288543.8374100092"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 66376166.041666664,
            "unit": "ns",
            "range": "± 255026.19023844678"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 213898412.33333334,
            "unit": "ns",
            "range": "± 1117090.0235712132"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 2316351575.6666665,
            "unit": "ns",
            "range": "± 16663338.760913562"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ded4a70d14f929469bbd571e078ee3afb1751296",
          "message": "Release v0.9.0 — options records for all four stages inherit the Abstractions 0.24 base records; 15 superseded constructors hidden; IsDryRun setters deprecated (#302)\n\n* feat: make logger optional on the multi-stream ctors, defaulting to NullLogger\n\nCompletes the constructor convergence begun on the single-stream types: every\nextractor and loader in this package now takes the logger last and optional,\nmatching the fleet-wide convention already followed by Etl-DbClient.\n\nSix required-logger constructors become optional:\n  XmlMultiStreamExtractor<T>(IEnumerable<Stream>, ILogger<T>? = null)\n  XmlMultiStreamExtractor<T>(IEnumerable<Stream>, XmlReaderSettings, ILogger<T>? = null)\n  XmlMultiStreamLoader<T>(Func<TRecord, Stream>, ILogger<T>? = null)\n  XmlMultiStreamLoader<T>(Func<TRecord, Stream>, XmlWriterSettings, ILogger<T>? = null)\n  XmlMultiStreamLoader<T>(Func<TRecord, IBufferWriter<byte>>, ILogger<T>? = null)\n  XmlMultiStreamLoader<T>(Func<TRecord, IBufferWriter<byte>>, XmlWriterSettings, ILogger<T>? = null)\n\nnull (or omitted) now resolves to NullLogger.Instance instead of throwing\nArgumentNullException. A useful side effect: reader/writer settings can now be\nsupplied WITHOUT also supplying a logger, which previously was not possible.\n\nNot a breaking change: each parameter list is unchanged, so the emitted\nsignatures are identical. Release build with TreatWarningsAsErrors is clean and\nPackageValidation passes, so the 6 PublicAPI.Shipped.txt entries were corrected\nin place rather than recorded as an add/remove pair.\n\nNo overload became ambiguous: the shorter overloads still win resolution\nbecause all of their parameters have a corresponding argument, while the longer\nforms now require default substitution.\n\nTests: the three tests asserting a null logger throws now assert the NullLogger\ncontract. 330 unit + 9 doc-example tests pass in Release with\nTreatWarningsAsErrors.\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>\n\n* chore: put the logger last on the internal test-injection ctors\n\nApplies Rule 6 of the fleet constructor standard: the logger is the final\nparameter on EVERY constructor, internal ones included.\n\n  multi-stream:  (…, settings, ILogger? logger, IProgressTimer timer)\n              -> (…, settings, IProgressTimer timer, ILogger? logger = null)\n\n  single-stream: (…, settings, ILogger? logger, IProgressTimer timer, Options? options = null)\n              -> (…, settings, Options? options, IProgressTimer timer, ILogger? logger = null)\n\nThe single-stream overloads needed the fuller reorder because `options` was\ntrailing; it moves ahead of the timer so the logger can be last, matching the\ncanonical Rule 6 shape (inputs, options, timer, logger).\n\nInternal-only: no public API change, no PublicAPI entry, no consumer impact and\nnothing to deprecate. Test call sites updated, including supplying the now\nnon-defaulted `options` argument on the single-stream internal constructors.\n\n330 unit + 9 doc-example tests pass in Release with TreatWarningsAsErrors.\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>\n\n* refactor: put the timer before options on the single-stream internal ctors\n\nRevises the order this PR originally used, following call-site evidence rather\nthan the existing majority.\n\n  (…, settings, Options? options, IProgressTimer timer, ILogger? logger = null)\n    -> (…, settings, IProgressTimer timer, Options? options = null, ILogger? logger = null)\n\nThe first version made `options` a required positional parameter so that the\nlogger could stay last. That forced `options: null` at 14 call sites to satisfy\na parameter none of them actually set - all 14 are now gone.\n\nOrdering is driven by how these constructors are called across the fleet\n(149 internal call sites):\n\n  IProgressTimer   149/149 pass one -> required, and the reason the overload exists\n  ILogger           34/149 pass a real logger -> optional\n  options            0/14  pass non-null -> optional\n\nTimer first is also what makes the trailing parameters optional at all: an\noptional parameter cannot precede a required one (CS1737).\n\nThe multi-stream internal constructors already matched this shape and are\nunchanged.\n\nTest call sites that passed a logger positionally now name it, since the fourth\npositional slot is `options`.\n\n330 unit + 9 doc-example tests pass in Release with TreatWarningsAsErrors.\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>\n\n* feat(options): options records for all four stages, inheriting the Abstractions 0.24 base records (ADR-0009, part 1) — draft until 0.24.0 publishes (#297)\n\n* feat(options): options records for all four stages inheriting the Abstractions 0.24 base records (ADR-0009, part 1)\n\nXmlSingleStreamExtractorOptions and XmlSingleStreamLoaderOptions become\nsealed records (they were classes) inheriting ExtractorOptions /\nLoaderOptions, and gain ReaderSettings / WriterSettings plus, on the\nloader, IsDryRun. New XmlMultiStreamExtractorOptions and\nXmlMultiStreamLoaderOptions carry the same for the multi-stream stages. The\nreader/writer settings travel on the record the way Json carries\nSerializerOptions - nested as the XmlReaderSettings / XmlWriterSettings\ninstance, not flattened.\n\nThe single-stream stages' private core constructors chain base(options)\nand take the settings from the record when none were passed positionally;\nthe multi-stream stages gain (source, options, logger = null) record\nconstructors (streams; streamFactory; bufferWriterFactory) that chain\nbase(options). options is optional: every existing call keeps binding\nwhere it binds today (a compile-time guard test covers the positional-null\nshapes). The settings-taking and single-argument constructors are unchanged\nhere; hiding them is part 2.\n\nISupportDryRun dropped from both loaders (Abstractions 0.24 removes it);\nthe two dry-run contract tests use the now non-generic TestKit base.\nAbstractions / ErrorPolicies / TestKit / TestKit.Xunit 0.23.2 -> 0.24.0 -\nnot published yet; built against the local feed, PR stays draft.\n\nPublicAPI: 47 added entries (the converted records' synthesized members\nincluded; derived-record <Clone>$ lines left out as unmatchable); ten\npre-existing unrecorded XmlReport members re-surfaced and tracked in #296.\nApiCompat: CP0008 x10 for ISupportDryRun; the class->record conversion\nreported no break. Tests: XmlOptionsRecordTests (9 cases). CHANGELOG\nAdded / Changed / Removed.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* chore(deps): the examples project references the 0.24.0 family too (missed in 861d29b)\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>\n\n* feat(options): hide the fifteen superseded ctors; deprecate the IsDryRun setters; README + migration guide (ADR-0009, part 2) (#298)\n\nFifteen constructors get [EditorBrowsable(Never)] and a remarks block and\nare retained permanently: the single-argument ones from #253 / #281 and\nevery overload that took XmlReaderSettings / XmlWriterSettings or a logger\npositionally, all superseded by (source, options, logger) with the\nsettings on the record. Not [Obsolete]: positional calls bind to them by\nexact match, so a warning could only be silenced by rewriting the call,\nand removal is a MissingMethodException for un-rebuilt callers. The\n(source, logger = null) and (source, options, logger = null) overloads\nstay visible.\n\nThe two IsDryRun setters are [Obsolete] on the accessor (reads stay\nclean); the constructor assignments sit under a CS0618 pragma as the\nsupported replacement; the four test initializers configure IsDryRun\nthrough the records.\n\nREADME: the \"Constructor overloads\" section describes the record shape\nwith an example and the four records' members. docs/migrations/\nv0.8-to-v0.9.md is the first real migration guide in this repo. CHANGELOG\nChanged / Deprecated. No PublicAPI text change.\n\nNot done: the internal timer-injection constructors still take the\nsettings positionally (14 test call sites, one of which asserts the null\nguard); converting them to the record is a follow-up if wanted.\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>\n\n* chore: merge main into vNext (Dependabot #287/#288/#289) ahead of the 0.9.0 release (#300)\n\n* chore(deps): bump the github-actions group across 1 directory with 4 updates\n\nBumps the github-actions group with 4 updates in the / directory: [github/codeql-action/init](https://github.com/github/codeql-action), [github/codeql-action/analyze](https://github.com/github/codeql-action), [github/codeql-action/upload-sarif](https://github.com/github/codeql-action) and [softprops/action-gh-release](https://github.com/softprops/action-gh-release).\n\n\nUpdates `github/codeql-action/init` from 4.37.7 to 4.37.9\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/ff2f1c621b7f889edc0d3c761ac2e6a3f8cdb0dd...cdf488f595d80d6e07e03d4674febd5ab45fa938)\n\nUpdates `github/codeql-action/analyze` from 4.37.7 to 4.37.9\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/ff2f1c621b7f889edc0d3c761ac2e6a3f8cdb0dd...cdf488f595d80d6e07e03d4674febd5ab45fa938)\n\nUpdates `github/codeql-action/upload-sarif` from 4.37.7 to 4.37.9\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/ff2f1c621b7f889edc0d3c761ac2e6a3f8cdb0dd...cdf488f595d80d6e07e03d4674febd5ab45fa938)\n\nUpdates `softprops/action-gh-release` from 3.0.2 to 3.0.3\n- [Release notes](https://github.com/softprops/action-gh-release/releases)\n- [Changelog](https://github.com/softprops/action-gh-release/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/softprops/action-gh-release/compare/3d0d9888cb7fd7b750713d6e236d1fcb99157228...efb35369e0ad2afab669f228072c1b0d510eae64)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.37.9\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.37.9\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.37.9\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: softprops/action-gh-release\n  dependency-version: 3.0.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* Bump the dotnet-dependencies group with 7 updates\n\nBumps Meziantou.Analyzer from 3.0.172 to 3.0.201\nBumps Roslynator.Analyzers from 4.16.1 to 5.0.0\nBumps SonarAnalyzer.CSharp from 10.32.0.713 to 10.33.0.1635\nBumps Wolfgang.Etl.Abstractions from 0.23.2 to 0.23.4\nBumps Wolfgang.Etl.ErrorPolicies from 0.23.2 to 0.23.4\nBumps Wolfgang.Etl.TestKit from 0.23.2 to 0.23.4\nBumps Wolfgang.Etl.TestKit.Xunit from 0.23.2 to 0.23.4\n\n---\nupdated-dependencies:\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.201\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Roslynator.Analyzers\n  dependency-version: 5.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.33.0.1635\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.Abstractions\n  dependency-version: 0.23.4\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.ErrorPolicies\n  dependency-version: 0.23.4\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.ErrorPolicies\n  dependency-version: 0.23.4\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.TestKit\n  dependency-version: 0.23.4\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.TestKit\n  dependency-version: 0.23.4\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.TestKit.Xunit\n  dependency-version: 0.23.4\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* Bump the dotnet-dependencies group with 7 updates\n\nBumps Meziantou.Analyzer from 3.0.201 to 3.0.234\nBumps Microsoft.Bcl.AsyncInterfaces from 10.0.11 to 10.0.12\nBumps Microsoft.Extensions.Logging.Abstractions from 10.0.11 to 10.0.12\nBumps Microsoft.Extensions.Logging.Console from 10.0.11 to 10.0.12\nBumps Microsoft.SourceLink.GitHub from 10.0.400 to 10.0.401\nBumps SonarAnalyzer.CSharp from 10.33.0.1635 to 10.34.0.3385\nBumps System.Diagnostics.DiagnosticSource from 10.0.11 to 10.0.12\n\n---\nupdated-dependencies:\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.234\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Bcl.AsyncInterfaces\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Bcl.AsyncInterfaces\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Console\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.SourceLink.GitHub\n  dependency-version: 10.0.401\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.34.0.3385\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Diagnostics.DiagnosticSource\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>\n\n* release: v0.9.0\n\noptions records for all four stages inherit the Abstractions 0.24 base records; 15 superseded constructors hidden; IsDryRun setters deprecated MINOR bump from v0.8.1.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* fix: RequiresUnreferencedCode on the three multi-stream record constructors; observable ReaderSettings/WriterSettings tests (review on #302)\n\nThe record constructors added in #297 on XmlMultiStreamExtractor\n(streams, options, logger) and XmlMultiStreamLoader (streamFactory /\nbufferWriterFactory, options, logger) reach XmlSerializer like every\nother public constructor but lacked the trim/AOT annotation, so a\ntrimming caller got no IL2026 at those entry points.\n\nXmlOptionsRecordTests gains four facts that observe the nested settings\nthrough behaviour rather than assignment: a one-character\nMaxCharactersInDocument on the record's ReaderSettings fails the read on\nboth extractors, and OmitXmlDeclaration on the record's WriterSettings\nis visible in both loaders' output.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: Claude Opus 4.8 <noreply@anthropic.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-17T03:01:47Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/ded4a70d14f929469bbd571e078ee3afb1751296"
        },
        "date": 1789618951685,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1339980.79296875,
            "unit": "ns",
            "range": "± 3242.7764919558463"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 591354.8802083334,
            "unit": "ns",
            "range": "± 18950.745673727935"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2527114.4140625,
            "unit": "ns",
            "range": "± 329395.2955005242"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 21137401.114583332,
            "unit": "ns",
            "range": "± 24204.08173902549"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 134769790.25,
            "unit": "ns",
            "range": "± 652306.9095538445"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 64601694.44444445,
            "unit": "ns",
            "range": "± 1002340.5006997001"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 198407039,
            "unit": "ns",
            "range": "± 1697499.797938427"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 2145751418.3333333,
            "unit": "ns",
            "range": "± 19291273.35240692"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "efad7989bfbe5867cde6235e2afe46aa9e71d864",
          "message": "docs: tell contributors how to enable the shipped gitleaks pre-commit hook (#316)\n\n* docs: tell contributors how to enable the shipped gitleaks pre-commit hook\n\nThe template upgrade added .githooks/pre-commit, but git only runs it after\n`git config core.hooksPath .githooks`, and nothing in the repository said so.\nAdds the template's Getting Started step (hook, CLI install, --no-verify).\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* docs: secret-scan step - Linux install path, \"secrets\" not \"credentials\", comma\n\nReview feedback (repo-template#577 carries the same wording upstream).\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Chris Wolfgang <cwolfgan@ptd.net>\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-18T02:23:03Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/efad7989bfbe5867cde6235e2afe46aa9e71d864"
        },
        "date": 1789705302799,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1804248.5989583333,
            "unit": "ns",
            "range": "± 214.15236674065355"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 875304.5065104166,
            "unit": "ns",
            "range": "± 7956.539102552826"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2808226.9270833335,
            "unit": "ns",
            "range": "± 104486.02474114475"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 28547536.270833332,
            "unit": "ns",
            "range": "± 50369.70709888895"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 183251578.11111107,
            "unit": "ns",
            "range": "± 471680.0429241527"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 91402209.5,
            "unit": "ns",
            "range": "± 6332958.252906594"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 285616862.6666667,
            "unit": "ns",
            "range": "± 1510766.5510731079"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 3129686404.3333335,
            "unit": "ns",
            "range": "± 16755859.6538543"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7bd470c369de9f23b30888ee5e46d4854c53817b",
          "message": "docs(pack): add THIRD-PARTY-NOTICES.md and ship it in the package (#283) (#354)\n\nAdds the hand-maintained licence notices for the shipped runtime dependencies (Microsoft.Bcl.AsyncInterfaces, Microsoft.Extensions.Logging.Abstractions, System.Diagnostics.DiagnosticSource on the down-level targets — all MIT) in the Etl-Csv house format, and packs it unconditionally so a missing file fails `dotnet pack`.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-19T02:16:16Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/7bd470c369de9f23b30888ee5e46d4854c53817b"
        },
        "date": 1789791663770,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1838564.9752604167,
            "unit": "ns",
            "range": "± 13459.99412720955"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 879034.4814453125,
            "unit": "ns",
            "range": "± 8305.235639548246"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2813045.828125,
            "unit": "ns",
            "range": "± 128775.99051994634"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 27836379.104166668,
            "unit": "ns",
            "range": "± 45480.56031753787"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 188746452.11111107,
            "unit": "ns",
            "range": "± 1473056.3292346476"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 88185713.16666667,
            "unit": "ns",
            "range": "± 757918.885480223"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 280470887,
            "unit": "ns",
            "range": "± 843194.6804071999"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 3088628987.6666665,
            "unit": "ns",
            "range": "± 2542199.1191888046"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6cce14e1db24c8f46faedf67a046fd0da9ec9303",
          "message": "test: redundant usings removed from five test files (#365)\n\nResolves the 5 RedundantUsingDirective alerts.\n\nVerified locally: Release build 0 errors; unit suites green on net462 / net10.0.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-19T19:12:19Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/6cce14e1db24c8f46faedf67a046fd0da9ec9303"
        },
        "date": 1789878108410,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1827599.197265625,
            "unit": "ns",
            "range": "± 4351.554414733498"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 878708.8248697916,
            "unit": "ns",
            "range": "± 9952.005433827322"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2772113.0963541665,
            "unit": "ns",
            "range": "± 85667.12628824812"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 28649744.635416668,
            "unit": "ns",
            "range": "± 307121.7371620954"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 195509342.88888887,
            "unit": "ns",
            "range": "± 543730.3733050685"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 87915020,
            "unit": "ns",
            "range": "± 1550727.0831493046"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 277570135.6666667,
            "unit": "ns",
            "range": "± 4910589.864466827"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 2996584789.6666665,
            "unit": "ns",
            "range": "± 5383719.495740128"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6d0c32d2652ad31600b0518ad82840ed8e1c2940",
          "message": "ci(template): take the template's scorecard.yaml stryker.yaml (second pass after the workflow sync) (#379)\n\nThe 2026-09-21 template sync kept these files because they had their own\nshape (older template generations or hand-written variants). The template\nversions are a functional superset - same triggers plus the runner/tool\ndetection, SARIF filtering and score-history steps the fleet standardised on -\nand read the same tool manifest, so they are taken wholesale from\nrepo-template 3821e57.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-21T21:16:53Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/6d0c32d2652ad31600b0518ad82840ed8e1c2940"
        },
        "date": 1790050897141,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1037396.4759114584,
            "unit": "ns",
            "range": "± 9945.705375536245"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 443180.35367838544,
            "unit": "ns",
            "range": "± 6608.010715335964"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 1610066.0859375,
            "unit": "ns",
            "range": "± 41219.883064613525"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 18402901.96875,
            "unit": "ns",
            "range": "± 297330.4932089656"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 116525692.26666667,
            "unit": "ns",
            "range": "± 880074.464230778"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 47947747.03030303,
            "unit": "ns",
            "range": "± 239376.11625378832"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 170787539.66666666,
            "unit": "ns",
            "range": "± 6131816.228767161"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 1898264541.3333333,
            "unit": "ns",
            "range": "± 29801922.439293414"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "89dd6a8b546026498d608cc4930bf67dd14dd8b0",
          "message": "chore(pack): advance PackageValidation baseline to 0.10.0 (#393)\n\nv0.10.0 published and the flatcontainer index has it, so the baseline can move off 0.9.0.\nDoing this before the CDN catches up fails the pack with NU1102.\n\nCarries an `internal` changelog fragment rather than the `no-changelog` label — the change is\nreal, just not consumer-visible.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-23T01:28:24Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/89dd6a8b546026498d608cc4930bf67dd14dd8b0"
        },
        "date": 1790137376024,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1756004.4388020833,
            "unit": "ns",
            "range": "± 13011.790154209622"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 871598.2154947916,
            "unit": "ns",
            "range": "± 9033.501272488196"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2815363.921875,
            "unit": "ns",
            "range": "± 128615.31932924561"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 28115678.260416668,
            "unit": "ns",
            "range": "± 173910.4765766331"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 181579808.11111107,
            "unit": "ns",
            "range": "± 325660.7550861104"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 87424858.33333333,
            "unit": "ns",
            "range": "± 424050.07746796054"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 280701247.3333333,
            "unit": "ns",
            "range": "± 1575340.094910408"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 2911167632.3333335,
            "unit": "ns",
            "range": "± 4072455.2528800527"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "89dd6a8b546026498d608cc4930bf67dd14dd8b0",
          "message": "chore(pack): advance PackageValidation baseline to 0.10.0 (#393)\n\nv0.10.0 published and the flatcontainer index has it, so the baseline can move off 0.9.0.\nDoing this before the CDN catches up fails the pack with NU1102.\n\nCarries an `internal` changelog fragment rather than the `no-changelog` label — the change is\nreal, just not consumer-visible.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-23T01:28:24Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/89dd6a8b546026498d608cc4930bf67dd14dd8b0"
        },
        "date": 1790223764138,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1818546.109375,
            "unit": "ns",
            "range": "± 45246.15029725447"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 914780.0667317709,
            "unit": "ns",
            "range": "± 24289.01519426257"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2895195.3072916665,
            "unit": "ns",
            "range": "± 51512.40376663166"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 28172689.447916668,
            "unit": "ns",
            "range": "± 46502.51886887139"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 187034666.55555558,
            "unit": "ns",
            "range": "± 2523085.3744091108"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 88840881.83333333,
            "unit": "ns",
            "range": "± 731502.5045730078"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 273309293.3333333,
            "unit": "ns",
            "range": "± 3151553.1947015165"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 2965403887,
            "unit": "ns",
            "range": "± 10872876.29848013"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "79a398b68d367bd966ceefd22e32998d0359c9c8",
          "message": "Bump the dotnet-dependencies group with 2 updates (#396)\n\nBumps Meziantou.Analyzer from 3.0.259 to 3.0.290\nBumps nuget-license from 4.0.17 to 4.0.18\n\n---\nupdated-dependencies:\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.290\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: nuget-license\n  dependency-version: 4.0.18\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-25T02:08:57Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/79a398b68d367bd966ceefd22e32998d0359c9c8"
        },
        "date": 1790310151229,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1407923.88671875,
            "unit": "ns",
            "range": "± 1344.6026511835587"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 658035.9215494791,
            "unit": "ns",
            "range": "± 3920.6177397005754"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2569472.2213541665,
            "unit": "ns",
            "range": "± 238747.51405689493"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 22305168.5,
            "unit": "ns",
            "range": "± 121425.57922193262"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 145801331.5,
            "unit": "ns",
            "range": "± 1167614.4271119372"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 62982803,
            "unit": "ns",
            "range": "± 336311.30069650034"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 209460060,
            "unit": "ns",
            "range": "± 1334918.3776755792"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 2297897399,
            "unit": "ns",
            "range": "± 4821082.358899607"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "2d2b609485c06dd33e33c4efce29c16a09f108f0",
          "message": "build(deps): bump urllib3 from 2.7.0 to 2.8.0 in /.github/requirements (#409)\n\nBumps [urllib3](https://github.com/urllib3/urllib3) from 2.7.0 to 2.8.0.\n- [Release notes](https://github.com/urllib3/urllib3/releases)\n- [Changelog](https://github.com/urllib3/urllib3/blob/main/CHANGES.rst)\n- [Commits](https://github.com/urllib3/urllib3/compare/2.7.0...2.8.0)\n\n---\nupdated-dependencies:\n- dependency-name: urllib3\n  dependency-version: 2.8.0\n  dependency-type: indirect\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-11T01:29:26Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/2d2b609485c06dd33e33c4efce29c16a09f108f0"
        },
        "date": 1791692642657,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1794046.9225260417,
            "unit": "ns",
            "range": "± 6267.984999237762"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 927509.6194661459,
            "unit": "ns",
            "range": "± 13316.30169461637"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2859625.0078125,
            "unit": "ns",
            "range": "± 112061.4878307401"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 29113493.322916668,
            "unit": "ns",
            "range": "± 102796.91644641366"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 185507455.33333334,
            "unit": "ns",
            "range": "± 1810380.2602131225"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 90159190.66666667,
            "unit": "ns",
            "range": "± 2201251.854132912"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 313593823,
            "unit": "ns",
            "range": "± 2225525.384602701"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 2982576193,
            "unit": "ns",
            "range": "± 5847267.559544031"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c0ed207bad3cc2f6cacb566f4b6608ce00146d1c",
          "message": "ci(semgrep): explain --no-deps without the removed PyJWT override (#450)\n\nThe install step's comment still described --no-deps as carrying an override\nof semgrep's PyJWT pin (and, in older copies, pointed at semgrep-overrides.txt).\nThe override is gone: semgrep 1.179.0+ declares pyjwt>=2.15.0, so the lock\nneeds none. The flag stays; the comment now gives the reason that still holds.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-12T02:23:34Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/c0ed207bad3cc2f6cacb566f4b6608ce00146d1c"
        },
        "date": 1791779430742,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1795231.4990234375,
            "unit": "ns",
            "range": "± 8402.898154580458"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 867615.9547526041,
            "unit": "ns",
            "range": "± 17160.59081611018"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2780293.421875,
            "unit": "ns",
            "range": "± 104440.6119485495"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 30007949.25,
            "unit": "ns",
            "range": "± 1040011.7577871716"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 185595214.77777776,
            "unit": "ns",
            "range": "± 188284.25107012078"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 87208392.83333333,
            "unit": "ns",
            "range": "± 722821.8975246138"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 272572275,
            "unit": "ns",
            "range": "± 2258369.2968004593"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 2902272531,
            "unit": "ns",
            "range": "± 3406278.330519542"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ae71df626c35f1eff8ae304912bafa104da5efe7",
          "message": "build(deps): bump the github-actions group with 6 updates (#454)\n\nBumps the github-actions group with 6 updates:\n\n| Package | From | To |\n| --- | --- | --- |\n| [github/codeql-action/upload-sarif](https://github.com/github/codeql-action) | `4.38.2` | `4.38.3` |\n| [github/codeql-action/init](https://github.com/github/codeql-action) | `4.38.2` | `4.38.3` |\n| [github/codeql-action/analyze](https://github.com/github/codeql-action) | `4.38.2` | `4.38.3` |\n| [actions/upload-artifact](https://github.com/actions/upload-artifact) | `7.0.1` | `7.0.2` |\n| [actions/download-artifact](https://github.com/actions/download-artifact) | `8.0.1` | `8.0.2` |\n| [ossf/scorecard-action](https://github.com/ossf/scorecard-action) | `2.4.4` | `2.5.0` |\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.38.2 to 4.38.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/2892aa5e19bbd11bc0cff5427e3b750a04d9e3c2...24c54180a607b1449ed407dd24f251e4e9147c8d)\n\nUpdates `github/codeql-action/init` from 4.38.2 to 4.38.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/2892aa5e19bbd11bc0cff5427e3b750a04d9e3c2...24c54180a607b1449ed407dd24f251e4e9147c8d)\n\nUpdates `github/codeql-action/analyze` from 4.38.2 to 4.38.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/2892aa5e19bbd11bc0cff5427e3b750a04d9e3c2...24c54180a607b1449ed407dd24f251e4e9147c8d)\n\nUpdates `actions/upload-artifact` from 7.0.1 to 7.0.2\n- [Release notes](https://github.com/actions/upload-artifact/releases)\n- [Commits](https://github.com/actions/upload-artifact/compare/043fb46d1a93c77aae656e7c1c64a875d1fc6a0a...cf430e030ddbb5b0abf93d22962f4752f3646cd9)\n\nUpdates `actions/download-artifact` from 8.0.1 to 8.0.2\n- [Release notes](https://github.com/actions/download-artifact/releases)\n- [Commits](https://github.com/actions/download-artifact/compare/3e5f45b2cfb9172054b4087a40e8e0b5a5461e7c...9000827ccba6bdab643e8b6fd33ac0654aef8333)\n\nUpdates `ossf/scorecard-action` from 2.4.4 to 2.5.0\n- [Release notes](https://github.com/ossf/scorecard-action/releases)\n- [Changelog](https://github.com/ossf/scorecard-action/blob/main/RELEASE.md)\n- [Commits](https://github.com/ossf/scorecard-action/compare/2d1146689b8cda280b9bc96326124645441f03bc...fa7117db83c52d787ae5a89f350999701505d78e)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.38.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.38.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.38.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: actions/upload-artifact\n  dependency-version: 7.0.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: actions/download-artifact\n  dependency-version: 8.0.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: ossf/scorecard-action\n  dependency-version: 2.5.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-10-15T18:04:58Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/ae71df626c35f1eff8ae304912bafa104da5efe7"
        },
        "date": 1792124471111,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1953446.3606770833,
            "unit": "ns",
            "range": "± 20438.271209159793"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 886254.6022135416,
            "unit": "ns",
            "range": "± 6185.838571973151"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 3075125.0677083335,
            "unit": "ns",
            "range": "± 434059.43185111944"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 28295552.354166668,
            "unit": "ns",
            "range": "± 84431.30807724179"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 183517460.66666666,
            "unit": "ns",
            "range": "± 846593.307088532"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 88054970.66666667,
            "unit": "ns",
            "range": "± 318122.03815255134"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 277115832.6666667,
            "unit": "ns",
            "range": "± 1777282.6860762283"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 2994269348,
            "unit": "ns",
            "range": "± 8575411.36561547"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "79eaa852ab65101f847fc992ee22013cf598375e",
          "message": "ci(semgrep): run on Python 3.14; semgrep-core crashes on 3.15 (semgrep/semgrep#11979) (#534)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-03T02:12:46Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/79eaa852ab65101f847fc992ee22013cf598375e"
        },
        "date": 1793706466789,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1399900.26953125,
            "unit": "ns",
            "range": "± 3119.8737542268254"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 671477.2529296875,
            "unit": "ns",
            "range": "± 4777.522828483537"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2374528.828125,
            "unit": "ns",
            "range": "± 138398.53172189585"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 22888021.90625,
            "unit": "ns",
            "range": "± 238540.4172037585"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 150407352.16666666,
            "unit": "ns",
            "range": "± 756881.5450435563"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 65781405.625,
            "unit": "ns",
            "range": "± 1360865.7882038793"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 221716903.33333334,
            "unit": "ns",
            "range": "± 840452.0940634174"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 2350680789.6666665,
            "unit": "ns",
            "range": "± 38255519.41740368"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "43913d1341ec9a34e83f4c2b763f2ab3fcb87661",
          "message": "ci: release.yaml enforces the same two coverage gates as pr.yaml (#490)\n\n* ci(pr): hold every test assembly to 100% line coverage (#489)\n\nThe repository floor of 97 was a stop-gap while a test assembly sat below\n100. All three (Unit, DocExamples, SourceLink) and all 33 test classes now\nreport 100% locally, so CODECOV_TEST_MINIMUM returns to the template's 100\nand the floor comment goes.\n\nRefs #375\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs(changelog): move the assembler change to its own PR\n\nscripts/changelog.ps1 is a protected file (protected-files.yaml), so it\ncannot share a PR with CHANGELOG.md. This PR keeps the CHANGELOG.md fixes;\nthe assembler fix moves to a protected-only PR stacked on it.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(changelog): assemble keeps the footer in step and does not double PR refs\n\nscripts/changelog.ps1 assemble now skips the (#N) suffix when the fragment\nalready cites that PR (the source of CHANGELOG's doubled (#283)/(#347)),\nrewrites the [Unreleased] compare link to diff from the new tag, and adds\nthe new version's vPREV...vNEW link.\n\nRefs #457\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci: release.yaml enforces the same two coverage gates as pr.yaml\n\nrelease.yaml applied a flat CODECOV_MINIMUM (90) to every module, so a test\nassembly could pass the release gate at a level the PR gate rejects. It\nnow carries CODECOV_TEST_MINIMUM (100) and the pr.yaml Stage 2 parser:\ntest assemblies identified by location under tests/, top-level rows only,\nthe non-greedy final-percent match, floored percent. pr.yaml's three\n'Enforce 90% coverage threshold' steps are renamed 'Enforce coverage\nthresholds'; build-pr.ps1's help names release.yaml too.\n\nRefs #468\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(pr): coverage step names carry no percentage\n\nThe coverage steps are now just 'Enforce coverage thresholds' and the\nStage 1 summary line says 'coverage gate'; the values live only in the\nenv block (CODECOV_MINIMUM / CODECOV_TEST_MINIMUM), so changing a\nthreshold never means renaming a step. Step names are not required-check\ncontexts (job names are), so the ruleset is unaffected. Same change as\nChris-Wolfgang/repo-template#795.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-04T03:24:01Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/43913d1341ec9a34e83f4c2b763f2ab3fcb87661"
        },
        "date": 1793793580518,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1813558.9208984375,
            "unit": "ns",
            "range": "± 8697.875896035353"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 903118.84375,
            "unit": "ns",
            "range": "± 12808.459842046028"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2869015.03125,
            "unit": "ns",
            "range": "± 57034.50433130053"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 28471924.322916668,
            "unit": "ns",
            "range": "± 187253.4964267146"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 183526597.7777778,
            "unit": "ns",
            "range": "± 58820.307968262234"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 91347567.66666667,
            "unit": "ns",
            "range": "± 1596543.2667354597"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 272819777.6666667,
            "unit": "ns",
            "range": "± 3093700.086934791"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 2992217586.6666665,
            "unit": "ns",
            "range": "± 12146034.90490828"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "14a71d97e390d2587a73ba9122c32e55689c194a",
          "message": "ci(aot): adopt the canonical AOT smoke workflow (aot.yaml -> aot-smoke.yaml) (#513)\n\n* ci(aot): rename aot.yaml to aot-smoke.yaml (content unchanged)\n\nA pure rename, committed on its own so `git log --follow` keeps the\nworkflow's history across the canonical rewrite in the next commit.\n\nRefs #401\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* ci(aot): adopt the canonical AOT smoke workflow\n\nReplace the repo-specific smoke with the fleet-canonical aot-smoke.yaml.\nOnly the three env values are repo-specific:\n\n- SMOKE_PROJECT: tests/Wolfgang.Etl.Xml.AotSmoke/Wolfgang.Etl.Xml.AotSmoke.csproj\n- LIBRARY_NAMESPACE: Wolfgang.Etl.Xml\n- ALLOWED_WARNING_REGEX: '' (no known accepted upstream warning)\n\nThe job name becomes \"AOT smoke (linux-x64)\" (was\n\"PublishAot + run (linux-x64)\"), the same string in every repo so a\nsingle required-check entry matches fleet-wide. Adds workflow_call so\nrelease.yaml can gate publishing on the same job; the pull_request\ntrigger targets main and has no paths filter.\n\nRefs #401\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* ci(aot): sync the header comment with the current canonical file\n\nThe canonical aot-smoke.yaml now documents that there is no push\ntrigger and that the check is run once on main with workflow_dispatch\nbefore it is made required. Comment-only change.\n\nRefs #401\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* ci(aot): strip the MSBuild project suffix before the namespace match\n\nMSBuild appends \" [<path>.csproj]\" to every warning line, and the smoke\nproject's path contains the library namespace, so the grep -F match hit\nevery IL warning (third-party ones included). Sync with the canonical\nfile, which now strips that suffix with sed first.\n\nRefs #401\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* ci(release): gate NuGet publish on the AOT smoke job (#514)\n\n* ci(release): gate NuGet publish on the AOT smoke job\n\nAdd an `aot-smoke` job (needs validate-release, contents: read) that\ncalls ./.github/workflows/aot-smoke.yaml from the tagged commit, and add\nit to publish-nuget's needs, so a release whose Native AOT smoke fails\ndoes not publish. No other job changes.\n\nRefs #401\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* ci(release): keep ./ on the AOT smoke call, as the docfx call does\n\nThe $/ form zizmor asks for is rejected by actionlint 1.7.12, which the\nactions audit pins and which is still the latest release.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-05T02:52:03Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/14a71d97e390d2587a73ba9122c32e55689c194a"
        },
        "date": 1793880215799,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1143768.6526692708,
            "unit": "ns",
            "range": "± 1781.6631559918426"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 546941.5921223959,
            "unit": "ns",
            "range": "± 12582.850414510302"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 1780408.53125,
            "unit": "ns",
            "range": "± 11071.666642253906"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 18475616.947916668,
            "unit": "ns",
            "range": "± 63711.3740079646"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 119095030.40000002,
            "unit": "ns",
            "range": "± 718272.3111300871"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 59195555.888888896,
            "unit": "ns",
            "range": "± 1081631.6266189052"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 176510503,
            "unit": "ns",
            "range": "± 838312.866028549"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 1900226800.6666667,
            "unit": "ns",
            "range": "± 17679661.63478137"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f30df2333e2ae7ae36f81c3a5324c365fe88ec64",
          "message": "Bump the dotnet-dependencies group with 2 updates (#539)\n\nBumps jetbrains.resharper.globaltools from 2026.2.3.1 to 2026.2.4.1\nBumps Meziantou.Analyzer from 3.0.317 to 3.0.320\n\n---\nupdated-dependencies:\n- dependency-name: jetbrains.resharper.globaltools\n  dependency-version: 2026.2.4.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.320\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-05T18:58:25Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/f30df2333e2ae7ae36f81c3a5324c365fe88ec64"
        },
        "date": 1793966310087,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1079262.2942708333,
            "unit": "ns",
            "range": "± 22150.758931921297"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 528729.0128580729,
            "unit": "ns",
            "range": "± 4150.076455223099"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 1697738.23828125,
            "unit": "ns",
            "range": "± 14732.77776776856"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 17490920.979166668,
            "unit": "ns",
            "range": "± 352415.3518756013"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 115883183.39999999,
            "unit": "ns",
            "range": "± 1927648.819931674"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 47293567.3939394,
            "unit": "ns",
            "range": "± 735153.9088847813"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 172478930.66666666,
            "unit": "ns",
            "range": "± 13924570.461189182"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 1752073772.6666667,
            "unit": "ns",
            "range": "± 11549802.043480674"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "211dea8182034a3c33cb872d09390caf65af2e1e",
          "message": "Bump the dotnet-dependencies group with 10 updates (#551)\n\nBumps dotnet-reportgenerator-globaltool from 5.5.12 to 5.6.0\nBumps dotnet-stryker from 5.0.0 to 5.1.0\nBumps jetbrains.resharper.globaltools from 2026.2.4.1 to 2026.3.0\nBumps Meziantou.Analyzer from 3.0.322 to 3.0.325\nBumps Microsoft.Bcl.AsyncInterfaces from 10.0.14 to 11.0.0\nBumps Microsoft.Extensions.Logging.Abstractions from 10.0.14 to 11.0.0\nBumps Microsoft.Extensions.Logging.Console from 10.0.14 to 11.0.0\nBumps Microsoft.SourceLink.GitHub from 10.0.403 to 11.0.100\nBumps SonarAnalyzer.CSharp from 10.35.0.4138 to 10.36.0.15337\nBumps System.Diagnostics.DiagnosticSource from 10.0.14 to 11.0.0\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-reportgenerator-globaltool\n  dependency-version: 5.6.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: dotnet-stryker\n  dependency-version: 5.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: jetbrains.resharper.globaltools\n  dependency-version: 2026.3.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.325\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Bcl.AsyncInterfaces\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Diagnostics.DiagnosticSource\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Console\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.SourceLink.GitHub\n  dependency-version: 11.0.100\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.36.0.15337\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-12T14:32:05Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/211dea8182034a3c33cb872d09390caf65af2e1e"
        },
        "date": 1794571303600,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1446524.939453125,
            "unit": "ns",
            "range": "± 1977.188304734914"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 719984.947265625,
            "unit": "ns",
            "range": "± 6451.453721343736"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2529306.6848958335,
            "unit": "ns",
            "range": "± 179109.2522211208"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 23697941.947916668,
            "unit": "ns",
            "range": "± 797893.2821782104"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 147607160.33333334,
            "unit": "ns",
            "range": "± 743907.9114326893"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 67603744.55555557,
            "unit": "ns",
            "range": "± 266393.6393948612"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 215756900.33333334,
            "unit": "ns",
            "range": "± 1603391.6024631453"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 2352322414,
            "unit": "ns",
            "range": "± 4085931.207198795"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "211dea8182034a3c33cb872d09390caf65af2e1e",
          "message": "Bump the dotnet-dependencies group with 10 updates (#551)\n\nBumps dotnet-reportgenerator-globaltool from 5.5.12 to 5.6.0\nBumps dotnet-stryker from 5.0.0 to 5.1.0\nBumps jetbrains.resharper.globaltools from 2026.2.4.1 to 2026.3.0\nBumps Meziantou.Analyzer from 3.0.322 to 3.0.325\nBumps Microsoft.Bcl.AsyncInterfaces from 10.0.14 to 11.0.0\nBumps Microsoft.Extensions.Logging.Abstractions from 10.0.14 to 11.0.0\nBumps Microsoft.Extensions.Logging.Console from 10.0.14 to 11.0.0\nBumps Microsoft.SourceLink.GitHub from 10.0.403 to 11.0.100\nBumps SonarAnalyzer.CSharp from 10.35.0.4138 to 10.36.0.15337\nBumps System.Diagnostics.DiagnosticSource from 10.0.14 to 11.0.0\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-reportgenerator-globaltool\n  dependency-version: 5.6.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: dotnet-stryker\n  dependency-version: 5.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: jetbrains.resharper.globaltools\n  dependency-version: 2026.3.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.325\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Bcl.AsyncInterfaces\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Diagnostics.DiagnosticSource\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Console\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.SourceLink.GitHub\n  dependency-version: 11.0.100\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.36.0.15337\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-12T14:32:05Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/211dea8182034a3c33cb872d09390caf65af2e1e"
        },
        "date": 1794617810720,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1861620.7008463542,
            "unit": "ns",
            "range": "± 3553.896776923955"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 877797.1907552084,
            "unit": "ns",
            "range": "± 12268.708683401268"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2822085.03125,
            "unit": "ns",
            "range": "± 139301.57353688628"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 28526921.635416668,
            "unit": "ns",
            "range": "± 116291.66602611817"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 181128615.44444442,
            "unit": "ns",
            "range": "± 654685.3628177509"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 90889277.22222222,
            "unit": "ns",
            "range": "± 711147.0659354395"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 274852380,
            "unit": "ns",
            "range": "± 1825319.9164017797"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 2964588100.3333335,
            "unit": "ns",
            "range": "± 595662.1788600761"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "211dea8182034a3c33cb872d09390caf65af2e1e",
          "message": "Bump the dotnet-dependencies group with 10 updates (#551)\n\nBumps dotnet-reportgenerator-globaltool from 5.5.12 to 5.6.0\nBumps dotnet-stryker from 5.0.0 to 5.1.0\nBumps jetbrains.resharper.globaltools from 2026.2.4.1 to 2026.3.0\nBumps Meziantou.Analyzer from 3.0.322 to 3.0.325\nBumps Microsoft.Bcl.AsyncInterfaces from 10.0.14 to 11.0.0\nBumps Microsoft.Extensions.Logging.Abstractions from 10.0.14 to 11.0.0\nBumps Microsoft.Extensions.Logging.Console from 10.0.14 to 11.0.0\nBumps Microsoft.SourceLink.GitHub from 10.0.403 to 11.0.100\nBumps SonarAnalyzer.CSharp from 10.35.0.4138 to 10.36.0.15337\nBumps System.Diagnostics.DiagnosticSource from 10.0.14 to 11.0.0\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-reportgenerator-globaltool\n  dependency-version: 5.6.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: dotnet-stryker\n  dependency-version: 5.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: jetbrains.resharper.globaltools\n  dependency-version: 2026.3.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.325\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Bcl.AsyncInterfaces\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Diagnostics.DiagnosticSource\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Console\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.SourceLink.GitHub\n  dependency-version: 11.0.100\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.36.0.15337\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-12T14:32:05Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/211dea8182034a3c33cb872d09390caf65af2e1e"
        },
        "date": 1794655231985,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1447366.1764322917,
            "unit": "ns",
            "range": "± 2194.437564844167"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 698442.0192057291,
            "unit": "ns",
            "range": "± 10544.684800412024"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 2884026.0208333335,
            "unit": "ns",
            "range": "± 441490.5437823327"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 23276607.9375,
            "unit": "ns",
            "range": "± 66063.49720287902"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 150795352.83333334,
            "unit": "ns",
            "range": "± 2090757.8001877144"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 69477980.8888889,
            "unit": "ns",
            "range": "± 186909.92774784405"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 221815574.16666666,
            "unit": "ns",
            "range": "± 604399.7686333801"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 2350901547.6666665,
            "unit": "ns",
            "range": "± 2021239.6177802207"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b7cf78b4807d2a7bf85d9df70b8823d449a02cab",
          "message": "ci: shadow gate re-measures the last-measured commit on the same runner on alert (#556)\n\nThe stored gh-pages point comes from a different night/runner, so any slow\nrunner night failed the gate (2026-11-13: all 8 benchmarks 1.25-1.9x slower\nwith no perf-relevant change). On an alert the job now builds the\nlast-measured commit, runs it and current back to back, and fails only if\ncurrent is still >20% slower. Alerting points are no longer pushed to\ngh-pages, and publish/issue steps are gated to main.\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-14T18:44:38Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/b7cf78b4807d2a7bf85d9df70b8823d449a02cab"
        },
        "date": 1794743544791,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1154085.93359375,
            "unit": "ns",
            "range": "± 3158.984560948387"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 490710.7434895833,
            "unit": "ns",
            "range": "± 16339.455371737393"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 1671661.0390625,
            "unit": "ns",
            "range": "± 13217.928741777861"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 18341366.833333332,
            "unit": "ns",
            "range": "± 113589.3179387325"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 118448777.13333333,
            "unit": "ns",
            "range": "± 248534.37433404528"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 53947525.800000004,
            "unit": "ns",
            "range": "± 696574.698550607"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 182274704,
            "unit": "ns",
            "range": "± 20363756.226519138"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 1882019373.6666667,
            "unit": "ns",
            "range": "± 5446475.549520472"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "fe40bb695a4c731262f4c9e960a17e8df16c5da0",
          "message": "test: run the idempotency contract against XmlMultiStreamLoader (#583)\n\n* test: run the idempotency contract against XmlMultiStreamLoader\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* test: read the loader count from the created instance (CA1062)\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* test: guard the sut parameter instead of holding the loader in a field (CA1001)\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-18T13:21:38Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/fe40bb695a4c731262f4c9e960a17e8df16c5da0"
        },
        "date": 1795092248112,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1088206.7942708333,
            "unit": "ns",
            "range": "± 16509.0808460242"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 471953.3610026042,
            "unit": "ns",
            "range": "± 7381.720401410278"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 1567299.3645833333,
            "unit": "ns",
            "range": "± 47594.33737550379"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 17224323.145833332,
            "unit": "ns",
            "range": "± 18552.271326482354"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 115507084.73333333,
            "unit": "ns",
            "range": "± 2748640.403562172"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 50018002.24242424,
            "unit": "ns",
            "range": "± 1057268.6850933612"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 185181734,
            "unit": "ns",
            "range": "± 38756996.55592999"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 1800866207.3333333,
            "unit": "ns",
            "range": "± 28811828.818303432"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "423cda61de8375423ca342fd22c81abd767d365c",
          "message": "chore(pack): advance PackageValidation baseline to 0.12.0 (#671)\n\nThe release is on nuget.org, so the next release validates its API surface\nagainst what actually shipped.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-08T03:23:01Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/423cda61de8375423ca342fd22c81abd767d365c"
        },
        "date": 1796703274151,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1046503.4895833334,
            "unit": "ns",
            "range": "± 7756.355919466191"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 450724.388671875,
            "unit": "ns",
            "range": "± 11575.982579875505"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 1485443.123046875,
            "unit": "ns",
            "range": "± 23762.886919860935"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 16795733.927083332,
            "unit": "ns",
            "range": "± 229675.16904528195"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 107949849.33333333,
            "unit": "ns",
            "range": "± 2776032.308445277"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 46240449.666666664,
            "unit": "ns",
            "range": "± 510559.40633023006"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 174093318.66666666,
            "unit": "ns",
            "range": "± 14832035.373012036"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 1821856191.6666667,
            "unit": "ns",
            "range": "± 7971832.533450908"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "533a3969256364e00146d727f064beb5242cb570",
          "message": "Bump the dotnet-dependencies group with 8 updates (#736)\n\nBumps dotnet-reportgenerator-globaltool from 5.6.3 to 5.6.4\nBumps dotnet-symbol from 10.0.750501 to 11.0.756701\nBumps jetbrains.resharper.globaltools from 2026.3.1 to 2026.3.2\nBumps Meziantou.Analyzer from 3.0.357 to 3.0.362\nBumps Wolfgang.Etl.Abstractions from 0.29.0 to 0.30.0\nBumps Wolfgang.Etl.ErrorPolicies from 0.29.0 to 0.30.0\nBumps Wolfgang.Etl.TestKit from 0.29.0 to 0.30.0\nBumps Wolfgang.Etl.TestKit.Xunit from 0.29.0 to 0.30.0\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-reportgenerator-globaltool\n  dependency-version: 5.6.4\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: dotnet-symbol\n  dependency-version: 11.0.756701\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: jetbrains.resharper.globaltools\n  dependency-version: 2026.3.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.362\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.Abstractions\n  dependency-version: 0.30.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.ErrorPolicies\n  dependency-version: 0.30.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.ErrorPolicies\n  dependency-version: 0.30.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.TestKit\n  dependency-version: 0.30.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.TestKit\n  dependency-version: 0.30.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.TestKit.Xunit\n  dependency-version: 0.30.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-12-24T23:56:26Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Xml/commit/533a3969256364e00146d727f064beb5242cb570"
        },
        "date": 1798345247806,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 1000)",
            "value": 1155075.6451822917,
            "unit": "ns",
            "range": "± 6654.451535346258"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 1000)",
            "value": 471112.95621744794,
            "unit": "ns",
            "range": "± 6513.995683858286"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 1000)",
            "value": 1685889.3463541667,
            "unit": "ns",
            "range": "± 101464.13515442668"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 1000)",
            "value": 17609179.46875,
            "unit": "ns",
            "range": "± 198885.54301669565"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Extract(RecordCount: 100000)",
            "value": 116785237.5,
            "unit": "ns",
            "range": "± 1564862.4622153698"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.Load(RecordCount: 100000)",
            "value": 47904013.24242424,
            "unit": "ns",
            "range": "± 240089.09964097978"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.RoundTrip(RecordCount: 100000)",
            "value": 170112274.66666666,
            "unit": "ns",
            "range": "± 11740003.73599367"
          },
          {
            "name": "Wolfgang.Etl.Xml.ShadowWorkloads.XmlShadowWorkloads.ConcurrentExtractors(RecordCount: 100000)",
            "value": 1871488072.3333333,
            "unit": "ns",
            "range": "± 12920640.23354239"
          }
        ]
      }
    ]
  }
}