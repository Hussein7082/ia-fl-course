window.TIMINGS = {
 "intro": {
  "dur": 10.584,
  "marks": {
   "sub": 4.568,
   "priv": 8.162
  },
  "cues": [
   [
    0.1,
    "This lesson presents IA-FL: interference-aware federated learning."
   ],
   [
    4.568,
    "It mitigates interference in ultra-dense 6G networks, while keeping every user's data private."
   ]
  ]
 },
 "problem": {
  "dur": 19.536,
  "marks": {
   "tech": 2.771,
   "reuse": 9.92,
   "interf": 12.745,
   "bottleneck": 16.873
  },
  "cues": [
   [
    0.1,
    "6G networks will be very dense."
   ],
   [
    2.771,
    "Massive MIMO, aggressive spectrum reuse, terahertz links and reconfigurable surfaces all add capacity."
   ],
   [
    9.92,
    "But when neighbouring cells reuse the same band, each link also reaches the users of other cells, as interference."
   ],
   [
    16.873,
    "Interference becomes the shared bottleneck."
   ]
  ]
 },
 "approaches": {
  "dur": 29.568,
  "marks": {
   "central": 2.146,
   "fedavg": 12.12,
   "dp": 17.745,
   "iafl": 24.073
  },
  "cues": [
   [
    0.1,
    "How can the cells be coordinated?"
   ],
   [
    2.146,
    "Centralized methods, like coordinated multipoint, perform well, but they need the full channel state in one place, heavy signaling, and the users' raw measurements."
   ],
   [
    12.12,
    "Federated averaging keeps the data on the devices and scales well, but it ignores interference."
   ],
   [
    17.745,
    "Its private version, DP-FedAvg, adds privacy, but it is still blind to interference."
   ],
   [
    24.073,
    "IA-FL covers all three: it is interference-aware, private, and scalable."
   ]
  ]
 },
 "q1": {
  "dur": 2.712,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    1.131,
    "Compare the approaches."
   ]
  ]
 },
 "system": {
  "dur": 23.112,
  "marks": {
   "bs": 1.352,
   "ues": 6.196,
   "local": 9.79,
   "send": 14.907
  },
  "cues": [
   [
    0.1,
    "Here is the system."
   ],
   [
    1.352,
    "Seven base stations, each with sixteen antennas, reuse the same band."
   ],
   [
    6.196,
    "Sixty single-antenna users are spread across the cells."
   ],
   [
    9.79,
    "Each user trains a local model on its own channel, SINR and load measurements."
   ],
   [
    14.907,
    "Only clipped, noisy model updates, and the measured interference, go to the federated server."
   ],
   [
    20.844,
    "Raw data never leaves the device."
   ]
  ]
 },
 "signal": {
  "dur": 18.936,
  "marks": {
   "desired": 1.847,
   "interf": 6.352,
   "noise": 9.672,
   "sinr": 11.3,
   "rate": 15.584
  },
  "cues": [
   [
    0.1,
    "What does user k receive?"
   ],
   [
    1.847,
    "The signal from its serving base station, through its channel and beamformer, plus the signals that other cells send on the same band, plus receiver noise."
   ],
   [
    11.3,
    "The SINR compares the desired power with the interference plus noise, and from it we get each user's rate, and the network sum-rate."
   ]
  ]
 },
 "loop": {
  "dur": 23.448,
  "marks": {
   "b": 5.454,
   "t": 8.982,
   "p": 13.566,
   "a": 17.589
  },
  "cues": [
   [
    0.1,
    "IA-FL changes both sides of the federated loop."
   ],
   [
    3.631,
    "Each round has four steps."
   ],
   [
    5.454,
    "Broadcast: the server sends the current global model."
   ],
   [
    8.982,
    "Train: each user minimizes its task loss plus an interference penalty."
   ],
   [
    13.566,
    "Protect: the user clips its update and adds Gaussian noise."
   ],
   [
    17.589,
    "Aggregate: the server combines the updates, weighted by data size and an interference score."
   ]
  ]
 },
 "q2": {
  "dur": 2.52,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    1.131,
    "The training round."
   ]
  ]
 },
 "penalty": {
  "dur": 31.536,
  "marks": {
   "action": 1.886,
   "leak": 7.277,
   "omega": 12.29,
   "obj": 17.107,
   "grad": 21.508,
   "zero": 27.407
  },
  "cues": [
   [
    0.1,
    "First, the penalty."
   ],
   [
    1.886,
    "The model predicts a power-scaling action, a k, between zero and one."
   ],
   [
    7.277,
    "Rho k is the user's leakage: the power its link spills onto neighbouring users."
   ],
   [
    12.29,
    "The interference it generates is omega k, equal to a k times rho k."
   ],
   [
    17.107,
    "The local objective adds lambda times omega to the normal training loss."
   ],
   [
    21.508,
    "Its gradient grows with rho k, so high-leakage users are pushed hardest to scale down their power."
   ],
   [
    27.407,
    "With lambda equal to zero, this is plain FedAvg training."
   ]
  ]
 },
 "privacy": {
  "dur": 16.68,
  "marks": {
   "delta": 1.756,
   "clip": 5.076,
   "noise": 9.633,
   "send": 11.678
  },
  "cues": [
   [
    0.1,
    "Second, privacy."
   ],
   [
    1.756,
    "Each user computes its model update, delta k."
   ],
   [
    5.076,
    "If the update is longer than a threshold C, it is scaled down to length C."
   ],
   [
    9.633,
    "Then Gaussian noise is added."
   ],
   [
    11.678,
    "Only this clipped, noisy update is sent, which protects the user's local data."
   ]
  ]
 },
 "aggregate": {
  "dur": 25.464,
  "marks": {
   "n": 1.964,
   "score": 6.391,
   "good": 14.594,
   "norm": 19.386,
   "kzero": 21.86
  },
  "cues": [
   [
    0.1,
    "Third, aggregation."
   ],
   [
    1.964,
    "FedAvg weights each update by the user's number of samples, N k."
   ],
   [
    6.391,
    "IA-FL multiplies this by e to the kappa times I k, where I k is a bounded interference score between zero and one."
   ],
   [
    14.594,
    "Users that cause little interference get a higher score, so their updates count more."
   ],
   [
    19.386,
    "The weights are normalized to add up to one, and with kappa equal to zero, they are the FedAvg weights."
   ]
  ]
 },
 "q3": {
  "dur": 3.192,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    1.131,
    "The IA-FL equations."
   ]
  ]
 },
 "setup": {
  "dur": 23.712,
  "marks": {
   "p1": 2.42,
   "p2": 9.165,
   "p3": 12.563,
   "base": 16.04
  },
  "cues": [
   [
    0.1,
    "The method was tested in simulation."
   ],
   [
    2.42,
    "Seven base stations with sixteen antennas, sixty users, and one hundred megahertz of shared bandwidth."
   ],
   [
    9.165,
    "Two hundred training rounds, with two local epochs each."
   ],
   [
    12.563,
    "Lambda is zero point two, and kappa is four."
   ],
   [
    16.04,
    "IA-FL is compared with FedAvg, DP-FedAvg, and a centralized upper bound that knows the full channel state."
   ]
  ]
 },
 "results": {
  "dur": 29.016,
  "marks": {
   "sinr": 1.235,
   "rate": 12.251,
   "interf": 21.105
  },
  "cues": [
   [
    0.1,
    "The results."
   ],
   [
    1.235,
    "Average SINR: IA-FL converges to about fifteen point three decibels, three point nine above FedAvg, and only two point nine below the centralized bound."
   ],
   [
    12.251,
    "Sum-rate: thirty-eight point five megabits per second, twenty-seven percent more than FedAvg, and eighty-four percent of the centralized rate."
   ],
   [
    21.105,
    "And the interference the network generates falls from about zero point seven with FedAvg to zero point three six: nearly half."
   ]
  ]
 },
 "q4": {
  "dur": 2.448,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    1.131,
    "Read the results."
   ]
  ]
 },
 "conclusion": {
  "dur": 28.176,
  "marks": {
   "c1": 1.222,
   "c2": 5.948,
   "c3": 14.438,
   "future": 20.167,
   "end": 26.209
  },
  "cues": [
   [
    0.1,
    "To conclude."
   ],
   [
    1.222,
    "IA-FL handles learning, interference mitigation and privacy together."
   ],
   [
    5.948,
    "Against FedAvg, it gains three point nine decibels of SINR, twenty-seven percent of sum-rate, and cuts interference by about half, reaching eighty-four percent of the centralized sum-rate, without raw data or full channel state."
   ],
   [
    20.167,
    "Next steps: multi-antenna users, RIS-assisted networks, and more dynamic conditions."
   ],
   [
    26.209,
    "Now try the lesson practice."
   ]
  ]
 },
 "final1": {
  "dur": 2.928,
  "marks": {},
  "cues": [
   [
    0.1,
    "Lesson practice."
   ],
   [
    1.547,
    "Put it all together."
   ]
  ]
 },
 "finish": {
  "dur": 3.504,
  "marks": {},
  "cues": [
   [
    0.1,
    "Well done."
   ],
   [
    1.092,
    "That is the end of the IA-FL lesson."
   ]
  ]
 }
};
