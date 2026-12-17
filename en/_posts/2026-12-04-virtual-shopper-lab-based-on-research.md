---
layout: post
title:  "A virtual shopper lab based on scientific research"
date:   2026-12-04 09:00:00 +0100
categories: career
tags: career cv genai market-research product
author: Maciej Michałek
ref: wirtualne-laboratorium-kupujacych
description: "A research-based virtual shopper lab where AI shoppers react to product pages and ads, to weed out weak ideas before paying for media or human research."
---
My own project, developed as an innovation offering. The question I started from: can language models simulate consumer reactions to product content and ads reliably enough to quickly weed out weak ideas before a company spends money on media or on research with human participants?

The scientific literature gives a cautiously positive answer here, with many caveats. Models asked directly for a rating on a scale give biased results with little variation, and they show excessive rationality and sensitivity to how the question is worded. At the same time, there are methods that reduce these problems. I built the solution on those methods, not on intuition.

The core module is virtual shoppers built from the client's consumer segments and real reviews, who compare the client's product page with three to five competitors and decide: I buy your product, I buy a competitor's, or I walk away. The key methodological elements: the shoppers answer in words, and only those words are mapped onto a rating scale through semantic similarity — according to published results, this achieves about 90% of the test-retest reliability observed in humans; the task is a real choice, with a "buy nothing" option and a randomized order; the models' known systematic biases are measured and corrected; and the whole setup is calibrated on the client's earlier research and tests.

The second module, ad testing, carries the same logic over to paid media: virtual audiences see two to eight ad designs in a realistic feed, next to competitors' ads, and decide — click or scroll past. Ads are judged against the brand's own success criteria and its historical results, not general aesthetics.

What the solution does not do matters as much as what it does — and I stated that explicitly in the materials. It does not forecast exact CTR, CPM or ROAS, because the mechanics of ad auctions and delivery are beyond its reach. It does not replace brand image research for large campaigns. The first version does not cover video. I proposed a four-stage validation path with thresholds set in advance: a backtest on 5–10 historical ad sets (passed if it picks the true winner in at least 65% of pairs, against 50% for a coin toss), a comparison with the current selection process run by the team or agency, a blind live A/B test with predictions locked in beforehand, and a business readout through conversion, sales and marketing mix models.

I prepared a literature review, a solution specification and materials for executive boards that keep findings from scientific research clearly separate from illustrative assumptions.

Technologies: Python, language models, embeddings, discrete choice models, calibration methods.

Takeaway: in products that use AI to simulate people, honest limits are a selling point, not a weakness of the offering. The client's research teams know the limitations of these methods better than anyone — and they only trust whoever brings them up first.
