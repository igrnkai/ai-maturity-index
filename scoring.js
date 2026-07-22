/* The moat8 AI Maturity Index: scoring module.
   Single source of truth for all scoring math.
   Must match docs/methodology.md sections 5, 6 and 7 exactly.
   Pure functions only: no DOM, no state. Audit and adjust here.

   Input format: answers = { questionId: optionIndex }, optionIndex in 0..3.
   Option position IS the point value (options are ordered lowest to highest maturity).
*/

window.SCORING = (function () {

  /* ---- Configuration. The knobs a CTO may want to turn. ---- */

  var CONFIG = {

    /* Dimension weights. v1 ships equal on purpose: we have no calibration
       data yet, and unequal weights would be false precision.
       Revisit after the first 20 debriefs. Must sum to 1.0. */
    weights: {
      strategy: 0.20,
      people:   0.20,
      data:     0.20,
      process:  0.20,
      agentic:  0.20
    },

    /* Points per question: option index 0..3 maps to 0..3 points.
       Max points per dimension = 5 questions * 3 = 15. */
    maxPointsPerDimension: 15,

    /* Tie-break order for picking weakest dimensions.
       Ordered by typical leverage: fixing data usually unlocks the most,
       then agentic readiness, then strategy, then process, then people. */
    tieOrder: ["data", "agentic", "strategy", "process", "people"],

    /* How many weakest dimensions get a full roadmap block in the PDF. */
    roadmapDimensions: 3,

    /* Hidden lead score (see methodology.md section 7).
       Maps: questionId -> { optionIndex: leadPoints }. Never shown to the respondent. */
    leadRules: {
      "S3": { 2: 2, 3: 3 },          /* budget exists */
      "W3": { 1: 3, 2: 2, 3: 1 },    /* tried and failed is the hottest signal */
      "U1": { 1: 1, 2: 2, 3: 3 }     /* urgency (unscored question) */
    },
    leadBands: [
      { id: "hot",     name: "Hot",     min: 6, max: 9 },
      { id: "warm",    name: "Warm",    min: 3, max: 5 },
      { id: "nurture", name: "Nurture", min: 0, max: 2 }
    ]
  };

  /* ---- Core scoring ---- */

  /* Dimension score 0..100: sum of the 5 option indexes, normalized. */
  function dimensionScore(dimension, answers) {
    var points = 0;
    for (var i = 0; i < dimension.questions.length; i++) {
      var q = dimension.questions[i];
      var a = answers[q.id];
      points += (typeof a === "number" ? a : 0);
    }
    return Math.round((points / CONFIG.maxPointsPerDimension) * 100);
  }

  /* Overall score 0..100: weighted average of dimension scores. */
  function overallScore(dimensionScores) {
    var total = 0;
    for (var id in dimensionScores) {
      total += dimensionScores[id] * (CONFIG.weights[id] || 0);
    }
    return Math.round(total);
  }

  /* Level lookup from content: the band containing the overall score. */
  function levelFor(score, levels) {
    for (var i = 0; i < levels.length; i++) {
      if (score >= levels[i].min && score <= levels[i].max) return levels[i];
    }
    return levels[levels.length - 1];
  }

  /* Per-dimension band (foundation / momentum / frontier) for roadmap assembly. */
  function bandFor(score, bands) {
    for (var i = 0; i < bands.length; i++) {
      if (score >= bands[i].min && score <= bands[i].max) return bands[i];
    }
    return bands[bands.length - 1];
  }

  /* Weakest N dimensions, ascending by score.
     Ties broken by CONFIG.tieOrder (earlier in the list wins the roadmap slot). */
  function weakestDimensions(dimensionScores, n) {
    var ids = Object.keys(dimensionScores);
    ids.sort(function (a, b) {
      var diff = dimensionScores[a] - dimensionScores[b];
      if (diff !== 0) return diff;
      return CONFIG.tieOrder.indexOf(a) - CONFIG.tieOrder.indexOf(b);
    });
    return ids.slice(0, n);
  }

  /* Strongest dimension, tie-break reversed relative to weakestDimensions,
     so on a fully flat profile the "strength" can never collide with a roadmap slot. */
  function strongestDimension(dimensionScores) {
    var ids = Object.keys(dimensionScores);
    ids.sort(function (a, b) {
      var diff = dimensionScores[b] - dimensionScores[a];
      if (diff !== 0) return diff;
      return CONFIG.tieOrder.indexOf(b) - CONFIG.tieOrder.indexOf(a);
    });
    return ids[0];
  }

  /* Hidden lead score. answers must include the unscored final question. */
  function leadScore(answers) {
    var score = 0;
    for (var qid in CONFIG.leadRules) {
      var rule = CONFIG.leadRules[qid];
      var a = answers[qid];
      if (typeof a === "number" && rule[a] !== undefined) score += rule[a];
    }
    return score;
  }

  function leadBandFor(score) {
    var bands = CONFIG.leadBands;
    for (var i = 0; i < bands.length; i++) {
      if (score >= bands[i].min && score <= bands[i].max) return bands[i];
    }
    return bands[bands.length - 1];
  }

  /* ---- The one entry point the app uses. ---- */

  /* content = window.INDEX_CONTENT, answers = { questionId: optionIndex } */
  function computeResult(content, answers) {
    var dimensionScores = {};
    for (var i = 0; i < content.dimensions.length; i++) {
      var d = content.dimensions[i];
      dimensionScores[d.id] = dimensionScore(d, answers);
    }

    var overall = overallScore(dimensionScores);
    var level = levelFor(overall, content.levels);

    var dimensionBands = {};
    for (var id in dimensionScores) {
      dimensionBands[id] = bandFor(dimensionScores[id], content.bands);
    }

    var lead = leadScore(answers);

    return {
      dimensionScores: dimensionScores,
      dimensionBands: dimensionBands,
      overall: overall,
      level: level,
      act: content.acts[level.act - 1],
      weakest: weakestDimensions(dimensionScores, CONFIG.roadmapDimensions),
      strongest: strongestDimension(dimensionScores),
      leadScore: lead,
      leadBand: leadBandFor(lead)
    };
  }

  return {
    CONFIG: CONFIG,
    computeResult: computeResult,
    /* exposed for testing and audit */
    _dimensionScore: dimensionScore,
    _overallScore: overallScore,
    _levelFor: levelFor,
    _bandFor: bandFor,
    _leadScore: leadScore
  };

})();
