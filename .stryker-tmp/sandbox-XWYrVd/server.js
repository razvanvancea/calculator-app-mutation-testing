// @ts-nocheck
function stryNS_9fa48() {
  var g = typeof globalThis === 'object' && globalThis && globalThis.Math === Math && globalThis || new Function("return this")();
  var ns = g.__stryker__ || (g.__stryker__ = {});
  if (ns.activeMutant === undefined && g.process && g.process.env && g.process.env.__STRYKER_ACTIVE_MUTANT__) {
    ns.activeMutant = g.process.env.__STRYKER_ACTIVE_MUTANT__;
  }
  function retrieveNS() {
    return ns;
  }
  stryNS_9fa48 = retrieveNS;
  return retrieveNS();
}
stryNS_9fa48();
function stryCov_9fa48() {
  var ns = stryNS_9fa48();
  var cov = ns.mutantCoverage || (ns.mutantCoverage = {
    static: {},
    perTest: {}
  });
  function cover() {
    var c = cov.static;
    if (ns.currentTestId) {
      c = cov.perTest[ns.currentTestId] = cov.perTest[ns.currentTestId] || {};
    }
    var a = arguments;
    for (var i = 0; i < a.length; i++) {
      c[a[i]] = (c[a[i]] || 0) + 1;
    }
  }
  stryCov_9fa48 = cover;
  cover.apply(null, arguments);
}
function stryMutAct_9fa48(id) {
  var ns = stryNS_9fa48();
  function isActive(id) {
    if (ns.activeMutant === id) {
      if (ns.hitCount !== void 0 && ++ns.hitCount > ns.hitLimit) {
        throw new Error('Stryker: Hit count limit reached (' + ns.hitCount + ')');
      }
      return true;
    }
    return false;
  }
  stryMutAct_9fa48 = isActive;
  return isActive(id);
}
const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;
app.use(express.json());

// Serve files from the public folder
app.use(express.static(path.join(__dirname, stryMutAct_9fa48("0") ? "" : (stryCov_9fa48("0"), "public"))));

// Optional explicit homepage route
app.get(stryMutAct_9fa48("1") ? "" : (stryCov_9fa48("1"), "/"), (req, res) => {
  if (stryMutAct_9fa48("2")) {
    {}
  } else {
    stryCov_9fa48("2");
    res.sendFile(path.join(__dirname, stryMutAct_9fa48("3") ? "" : (stryCov_9fa48("3"), "public"), stryMutAct_9fa48("4") ? "" : (stryCov_9fa48("4"), "index.html")));
  }
});
app.post(stryMutAct_9fa48("5") ? "" : (stryCov_9fa48("5"), "/calculate"), (req, res) => {
  if (stryMutAct_9fa48("6")) {
    {}
  } else {
    stryCov_9fa48("6");
    const {
      number1,
      number2
    } = req.body;
    const n1 = Number(number1);
    const n2 = Number(number2);
    if (stryMutAct_9fa48("9") ? isNaN(n1) && isNaN(n2) : stryMutAct_9fa48("8") ? false : stryMutAct_9fa48("7") ? true : (stryCov_9fa48("7", "8", "9"), isNaN(n1) || isNaN(n2))) {
      if (stryMutAct_9fa48("10")) {
        {}
      } else {
        stryCov_9fa48("10");
        return res.status(400).json(stryMutAct_9fa48("11") ? {} : (stryCov_9fa48("11"), {
          error: stryMutAct_9fa48("12") ? "" : (stryCov_9fa48("12"), "Both inputs must be valid numbers")
        }));
      }
    }
    res.json(stryMutAct_9fa48("13") ? {} : (stryCov_9fa48("13"), {
      sum: stryMutAct_9fa48("14") ? n1 - n2 : (stryCov_9fa48("14"), n1 + n2)
    }));
  }
});
app.listen(PORT, () => {
  if (stryMutAct_9fa48("15")) {
    {}
  } else {
    stryCov_9fa48("15");
    console.log(stryMutAct_9fa48("16") ? `` : (stryCov_9fa48("16"), `Server running at http://localhost:${PORT}`));
  }
});