// AArtyP-01(D) Doctrine & Procedures quiz data (84 items across 6 modules).
// Every item verified directly against NATO Standard AArtyP-01 Edition D Version 1 (April 2021, STANAG 2934).
window.DOCTRINE_DATA = [
  // ---------- 1. CFF & MTO (14) ----------
  {
    id: "doc-cff-01", topic: "cff",
    q: "How many parts is a standard Call For Fire divided into, and how must they be transmitted?",
    a: "Three parts sent separately and subsequently: Warning Order, Location of Target, and Target Description / Method of Engagement / Fire and Control",
    d: [
      "Two parts sent together: Warning Order and Target Data, followed by a single readback",
      "Four parts sent in any order once all target data has been verified",
      "Six individual lines sent in one uninterrupted transmission without breaks"
    ],
    cite: "AArtyP-01(D) §4.2.3",
    exp: "The three parts follow a mandatory sequence and are sent separately to avoid confusion and stress the importance of each part."
  },
  {
    id: "doc-cff-02", topic: "cff",
    q: "Which elements are mandatory in Part 1 (Warning Order) of a Call For Fire?",
    a: "Observer Identification, Mission Type, and Target Number",
    d: [
      "Observer Identification, Target Grid, and Ammunition Type",
      "Mission Type, Number of Guns, and Method of Control",
      "Observer Identification, Direction, and Target Description"
    ],
    cite: "AArtyP-01(D) §4.2.3",
    exp: "Part 1 requires Observer ID, Mission Type, and the 6-character Target Number. Number of guns is conditional."
  },
  {
    id: "doc-cff-03", topic: "cff",
    q: "Which four mission types can follow 'Fire Mission' in the Warning Order?",
    a: "Adjust Fire, Fire for Effect, Immediate Suppression, and Immediate Smoke",
    d: [
      "Adjust Fire, Fire for Effect, Continuous Fire, and Final Protective Fire",
      "Area Fire, Precision Fire, Immediate Suppression, and Illumination",
      "Adjust Fire, Registration, Immediate Suppression, and Time on Target"
    ],
    cite: "AArtyP-01(D) §4.2.3",
    exp: "During the Warning Order, 'Fire Mission' (or 'Fire Mission Polar') must be followed by one of these four mission types."
  },
  {
    id: "doc-cff-04", topic: "cff",
    q: "What is the minimum grid accuracy for a map-spotted target versus a registration point?",
    a: "6-digit grid for a map-spotted target; 8- or 10-digit grid for registration points",
    d: [
      "4-digit grid for a map-spotted target; 6-digit grid for registration points",
      "8-digit grid for a map-spotted target; 10-digit grid for registration points",
      "6-digit grid for both map-spotted targets and registration points"
    ],
    cite: "AArtyP-01(D) §4.2.3",
    exp: "A 6-digit grid is the minimum standard for map-spotted targets, while registration points or high-accuracy points require at least 8 or 10 digits."
  },
  {
    id: "doc-cff-05", topic: "cff",
    q: "When may an observer locate a target using Polar Coordinates (Polar Plot)?",
    a: "Only when the observer's position is known by the FDC/CP, announced with 'Fire Mission Polar'",
    d: [
      "Whenever the observer has a compass, regardless of whether the FDC knows the OP location",
      "Only when working with non-ADP artillery units that cannot process MGRS grids",
      "Only after a registration point has been fired in the same grid square"
    ],
    cite: "AArtyP-01(D) §4.2.3",
    exp: "Polar plot consists of direction, distance, and vertical shift from the observer's position, so the FDC/CP must already know the observer's location."
  },
  {
    id: "doc-cff-06", topic: "cff",
    q: "What elements are included in a Shift from a Known Point (Target Number)?",
    a: "Target number, direction, horizontal shift, and vertical shift (if any), in meters unless specified",
    d: [
      "Target number, distance in kilometers, and altitude above mean sea level only",
      "Observer grid, target number, and azimuth in degrees only",
      "Target number, range in mils, and number of rounds in effect"
    ],
    cite: "AArtyP-01(D) §4.2.3",
    exp: "Both the observer and FDC/CP must know the reference target number; shifts are expressed in meters unless specified otherwise."
  },
  {
    id: "doc-cff-07", topic: "cff",
    q: "If the observer omits trajectory type in the Call For Fire, what is the default convention?",
    a: "Low angle for tube artillery and high angle for mortar units",
    d: [
      "High angle for both tube artillery and mortar units",
      "Low angle for both tube artillery and mortar units",
      "The FDC must halt and request trajectory confirmation before firing"
    ],
    cite: "AArtyP-01(D) §4.2.3",
    exp: "Trajectory type is optional in Method of Engagement; if omitted, tube artillery defaults to low angle and mortars to high angle."
  },
  {
    id: "doc-cff-08", topic: "cff",
    q: "What is the default required effect if the observer does not specify rounds or an effect?",
    a: "Neutralization",
    d: [
      "Destruction",
      "Suppression",
      "Harassment"
    ],
    cite: "AArtyP-01(D) §4.2.3",
    exp: "Under Effect Required, neutralization is the default effect when no specific number of rounds or percentage effect is ordered."
  },
  {
    id: "doc-cff-09", topic: "cff",
    q: "When is 'Time of Flight' always transmitted in the Message to Observer (MTO)?",
    a: "For high-angle missions, air observers, or a mix of different projectiles",
    d: [
      "Only for low-angle tube artillery missions under 5 km range",
      "Only when the observer explicitly orders 'At My Command'",
      "For every Fire for Effect mission regardless of trajectory or observer type"
    ],
    cite: "AArtyP-01(D) §4.2.4",
    exp: "Time of flight (in seconds) is always sent for high-angle missions, air observers, and mixed projectiles such as illumination with HE."
  },
  {
    id: "doc-cff-10", topic: "cff",
    q: "When is Angle T mandatory in the Message to Observer (MTO)?",
    a: "When Angle T is greater than 500 mils, or when the CFF is 'Danger Close'",
    d: [
      "When Angle T is greater than 200 mils, or during any night mission",
      "Only when an air observer is adjusting mortar fire",
      "Whenever the distance from observer to target exceeds 3,000 meters"
    ],
    cite: "AArtyP-01(D) §4.2.4",
    exp: "Angle T is mandatory in the MTO whenever it exceeds 500 mils or whenever the mission is declared Danger Close."
  },
  {
    id: "doc-cff-11", topic: "cff",
    q: "How is Angle T defined in AArtyP-01(D)?",
    a: "The angle between the Gun-Target Line (GTL) and the Observer-Target Line (OTL)",
    d: [
      "The vertical angle between the observer's eye level and the target altitude",
      "The angle between grid north and the Gun-Target Line",
      "The horizontal spread between the left and right flank guns of a battery"
    ],
    cite: "AArtyP-01(D) §4.2.4",
    exp: "Angle T is the angle formed at the target between the Gun-Target Line and the Observer-Target Line; large angles affect how corrections appear."
  },
  {
    id: "doc-cff-12", topic: "cff",
    q: "Which observer data items are mandatory in the MTO when a Call For Fire is 'Danger Close'?",
    a: "Error probable in range, Gun-Target Line, and Angle T",
    d: [
      "Shortest Time of Flight, Ordinate Altitude, and Battery Location",
      "Muzzle Velocity, Air Temperature, and Charge Number",
      "Target Attitude, Number of Guns, and Firing Unit Call Sign"
    ],
    cite: "AArtyP-01(D) §4.2.4",
    exp: "For Danger Close missions, the FDC must send Error probable in range (meters), Gun-Target Line (mils), and Angle T so the observer can assess troop safety."
  },
  {
    id: "doc-cff-13", topic: "cff",
    q: "Who originates an Emergency Call For Fire (E-CFF), and which template should the FDC use?",
    a: "An untrained observer; the FDC uses the ATP-97 NATO Land Urgent Voice Messages (LUVM) template",
    d: [
      "Any qualified FO in contact; the FDC uses the Annex M minefield template",
      "Only a company commander; the FDC uses the standard 3-part digital format",
      "A JTAC without aircraft; the FDC uses the ATP-3.3.2.1 9-line CAS template"
    ],
    cite: "AArtyP-01(D) §4.3.6",
    exp: "E-CFF is used by untrained observers under fire when no qualified FO is available. The FDC guides them using the ATP-97 LUVM template."
  },
  {
    id: "doc-cff-14", topic: "cff",
    q: "When processing an Emergency CFF, what area around the target should the FDC ask the untrained observer to describe?",
    a: "The surrounding area, about 1,000 meters around the target",
    d: [
      "Only the immediate 50-meter radius around the target",
      "A 5,000-meter sector behind the firing battery",
      "The exact distance in mils to the nearest artillery survey control point"
    ],
    cite: "AArtyP-01(D) §4.3.6",
    exp: "Asking the untrained observer to describe roughly 1,000 m around the target helps prevent fratricide, collateral damage, and target/observer location mix-ups."
  },

  // ---------- 2. Commands & Adjustment (14) ----------
  {
    id: "doc-cmd-01", topic: "cmd",
    q: "What does the observer command 'Do not load' allow the firing section to do?",
    a: "Prepare ammunition and lay on the target without loading a projectile",
    d: [
      "Load the projectile and propellant but hold the lanyard until ordered",
      "Halt all gun crew activity immediately for a safety incident",
      "Fire one adjusting round and then wait for further orders"
    ],
    cite: "AArtyP-01(D) §4.2.5",
    exp: "'Do not load' lets the unit lay on the target and report 'Laid' while keeping the breech unloaded until 'Cancel do not load' or 'Fire'."
  },
  {
    id: "doc-cmd-02", topic: "cmd",
    q: "What is the key difference between 'Check Firing' and 'Cease Loading'?",
    a: "Check Firing temporarily halts firing while loading continues; Cease Loading stops reloading so fire ends with bores clear",
    d: [
      "Check Firing ends the mission permanently; Cease Loading pauses for 5 seconds",
      "Check Firing halts all drills including loading; Cease Loading only stops fuzing",
      "Both commands mean the exact same thing and are used interchangeably"
    ],
    cite: "AArtyP-01(D) §4.2.5",
    exp: "During Check Firing, drills including loading continue; Cease Loading is used during multi-round fire so guns are not reloaded and finish with clear barrels."
  },
  {
    id: "doc-cmd-03", topic: "cmd",
    q: "What does the safety command 'Stop' do, and how is it lifted?",
    a: "Halts ALL activities including firing and loading on voice net at all levels; lifted by 'Cancel stop'",
    d: [
      "Pauses only the adjusting gun while the rest of the battery loads; lifted by 'Fire'",
      "Ends the current fire mission and deletes the target number; lifted by a new CFF",
      "Stops digital transmissions while voice firing continues; lifted by 'Resume'"
    ],
    cite: "AArtyP-01(D) §4.2.5",
    exp: "'Stop' is an emergency safety command halting all firing and loading across all levels on the voice net until 'Cancel stop' is issued."
  },
  {
    id: "doc-cmd-04", topic: "cmd",
    q: "What does the command 'Repeat' mean during Adjustment versus during Fire for Effect?",
    a: "In Adjustment: another round(s) at the last data; in FFE: the same number of rounds and method of fire as last ordered",
    d: [
      "In both Adjustment and FFE: read back the last radio message",
      "In Adjustment: double the last correction; in FFE: fire one extra checking round",
      "In Adjustment: fire a full battery volley; in FFE: repeat only the last single gun"
    ],
    cite: "AArtyP-01(D) §4.2.5",
    exp: "Never use 'Repeat' to ask someone to say a message again (use 'Say again'). In fire missions, 'Repeat' orders firing again."
  },
  {
    id: "doc-cmd-05", topic: "cmd",
    q: "When does the FDC report 'Shot' versus 'Rounds Complete'?",
    a: "'Shot' for the first adjusting round or first FFE volley; 'Rounds Complete' always when FFE is completed",
    d: [
      "'Shot' for every individual shell fired; 'Rounds Complete' only if requested by the FO",
      "'Shot' 5 seconds before impact; 'Rounds Complete' when the guns are laid",
      "'Shot' only during Fire for Effect; 'Rounds Complete' after each adjusting round"
    ],
    cite: "AArtyP-01(D) §4.2.5",
    exp: "'Shot' notifies the FO that the first adjusting round or first FFE volley has left the tube; 'Rounds Complete' confirms all FFE rounds have been fired."
  },
  {
    id: "doc-cmd-06", topic: "cmd",
    q: "By convention, how many seconds before predicted impact is 'Splash' reported, and when is it sent?",
    a: "5 seconds prior to impact; for high-angle fire, air observers, or when requested by a ground observer",
    d: [
      "10 seconds prior to impact; sent automatically on every mission by all NATO nations",
      "3 seconds prior to impact; sent only during Danger Close missions",
      "15 seconds prior to impact; sent only for illumination and smoke missions"
    ],
    cite: "AArtyP-01(D) §4.2.5",
    exp: "Splash is reported 5 seconds before predicted impact (or another interval if ordered, e.g. 'Report Splash 10'). USA and ESP always report Splash."
  },
  {
    id: "doc-cmd-07", topic: "cmd",
    q: "What does the FDC report 'Neglect' mean?",
    a: "A shell was fired at incorrect data or wrong ammunition; another round is fired automatically unless AMC or Danger Close is in force",
    d: [
      "The observer failed to send a correction within the allotted time window",
      "The target moved out of range before the volley could be delivered",
      "The firing unit cannot comply because of ammunition shortage"
    ],
    cite: "AArtyP-01(D) §4.2.5",
    exp: "When a round is fired with wrong data or wrong ammunition, the FDC reports 'Neglect' and refires automatically unless At My Command or Danger Close applies."
  },
  {
    id: "doc-cmd-08", topic: "cmd",
    q: "What is the difference between the FDC reports 'Laid' and 'Ready to fire'?",
    a: "'Laid' means guns are laid on firing data but not fired/loaded yet; 'Ready to fire' means aimed, loaded, and prepared to fire",
    d: [
      "'Laid' applies only to mortars; 'Ready to fire' applies only to tube artillery",
      "'Laid' means the FDC has computed data; 'Ready to fire' means rounds are in the air",
      "'Laid' means the priority target is cancelled; 'Ready to fire' means Check Firing is lifted"
    ],
    cite: "AArtyP-01(D) §4.2.5",
    exp: "The FO receives 'Laid' after a 'Do not load' CFF or when establishing a priority target, whereas 'Ready to fire' means weapons are loaded and ready."
  },
  {
    id: "doc-cmd-09", topic: "cmd",
    q: "What is the default Method of Control when the observer omits it from the Call For Fire?",
    a: "When ready",
    d: [
      "At my command",
      "Time on Target",
      "Restricted when ready"
    ],
    cite: "AArtyP-01(D) §4.2.3",
    exp: "By convention, 'When ready' is the default Method of Control when omitted, allowing effectors to fire as soon as they are ready."
  },
  {
    id: "doc-cmd-10", topic: "cmd",
    q: "How do Time On Target (TOT) and Time To Target (TTT) differ?",
    a: "TOT specifies the exact 4-digit clock time rounds hit; TTT gives countdown minutes and seconds after 'hack', usually for moving targets",
    d: [
      "TOT is the time the first volley is fired; TTT is the projectile's flight time in seconds",
      "TOT is used only for mortars; TTT is used only for Naval Fire Support",
      "TOT requires no time synchronization; TTT requires synchronized GPS clocks"
    ],
    cite: "AArtyP-01(D) §4.2.3",
    exp: "TOT (e.g. 'TOT 1525') requires synchronized clocks and is usually for preparatory fire. TTT (e.g. 'TTT 5 minutes') starts on 'hack' and suits moving targets."
  },
  {
    id: "doc-cmd-11", topic: "cmd",
    q: "In Target Grid adjustment, what are the two stages of adjusting artillery fire?",
    a: "Stage I: correct fire onto the spotting line; Stage II: bracket along the spotting line until suitable adjustment for FFE",
    d: [
      "Stage I: bracket in range first; Stage II: adjust left or right onto the target",
      "Stage I: fire a 3-round battery volley; Stage II: shift to an auxiliary point",
      "Stage I: establish height of burst; Stage II: switch to high-angle fire"
    ],
    cite: "AArtyP-01(D) §4.2.6",
    exp: "Standard adjustment gets rounds onto the spotting line first, then brackets in range (though experienced observers combine deviation and range corrections)."
  },
  {
    id: "doc-cmd-12", topic: "cmd",
    q: "During Target Grid adjustment, a round impacts to the right of your spotting line and beyond the target. What corrections do you send?",
    a: "Left and Drop (in meters)",
    d: [
      "Right and Add (in meters)",
      "Left and Add (in mils)",
      "Right and Drop (in mils)"
    ],
    cite: "AArtyP-01(D) §4.2.6",
    exp: "In Target Grid procedure, a round right of line gets 'Left', a round beyond (over) the target gets 'Drop', and all corrections are sent in meters."
  },
  {
    id: "doc-cmd-13", topic: "cmd",
    q: "What is the Creeping Fire technique and what correction increment does it use?",
    a: "Adjusting rounds onto a target using 100-meter corrections, used when limiting collateral damage or firing near close troops/structures",
    d: [
      "Halving each bracket down to 25 meters before entering Fire for Effect",
      "Walking a continuous barrage forward at 500 meters per minute",
      "Adjusting only deviation in 50-mil steps while keeping range fixed"
    ],
    cite: "AArtyP-01(D) §4.2.3",
    exp: "Creeping fire uses 100 m steps to move impacts cautiously toward the target when exceptional care is needed to avoid unwanted damage."
  },
  {
    id: "doc-cmd-14", topic: "cmd",
    q: "What is the difference between a 'DOUBTFUL' spotting and an 'UNOBSERVED' spotting?",
    a: "'DOUBTFUL' is observed but cannot be spotted as over/short/target/range correct; 'UNOBSERVED' is not seen but known to have impacted (usually heard)",
    d: [
      "'DOUBTFUL' means the round failed to detonate; 'UNOBSERVED' means the gun misfired",
      "'DOUBTFUL' is used only for airbursts; 'UNOBSERVED' is used only at night",
      "'DOUBTFUL' requires ending the mission; 'UNOBSERVED' automatically triggers a Repeat"
    ],
    cite: "AArtyP-01(D) §4.2.8",
    exp: "An unobserved round can still be reported as 'UNOBSERVED OVER' or 'UNOBSERVED SHORT' if heard impacting beyond or short of the target."
  },

  // ---------- 3. TLE & Survey (14) ----------
  {
    id: "doc-tle-01", topic: "tle",
    q: "What are the five requirements for achieving accurate and precise first-round Fire for Effect?",
    a: "Accurate target location/size, firing unit location, weapon/ammunition info, meteorological info, and computational procedures",
    d: [
      "Laser rangefinder, GPS coordinates, high-angle trajectory, proximity fuze, and FPF",
      "Air observer, registered check point, low wind speed, converged sheaf, and TOT",
      "CAT 1 coordinates, PGM ammunition, gyro laying, digital link, and MET message"
    ],
    cite: "AArtyP-01(D) §5.1.1",
    exp: "All five requirements must be met to deliver accurate and precise first-round Fire for Effect without adjustment."
  },
  {
    id: "doc-tle-02", topic: "tle",
    q: "Under STANAG 4635, how do Accuracy and Precision differ in the artillery error budget?",
    a: "Accuracy is the Mean Point of Impact (MPI) error relative to the aimpoint; Precision is the round-to-round random error around the MPI",
    d: [
      "Accuracy is the random scatter around the MPI; Precision is how close the MPI is to the aimpoint",
      "Accuracy applies only to target coordinates; Precision applies only to gun laying",
      "Accuracy is measured in mils; Precision is measured only in seconds of flight time"
    ],
    cite: "AArtyP-01(D) §5.1.2–5.1.3",
    exp: "Accuracy measures how close the MPI is to the aimpoint, while Precision measures the tight round-to-round dispersion around that MPI."
  },
  {
    id: "doc-tle-03", topic: "tle",
    q: "Which factor accounts for the largest share (67%) of artillery Mean Point of Impact (MPI) error?",
    a: "Meteorology",
    d: [
      "Muzzle velocity variations",
      "Projectile aerodynamics",
      "Gun laying and survey errors"
    ],
    cite: "AArtyP-01(D) §5.1.2",
    exp: "AArtyP-01(D) breaks down MPI error factors as: Meteorology 67%, Projectile aerodynamics 22%, Muzzle velocity 10%, and Other effects 1%."
  },
  {
    id: "doc-tle-04", topic: "tle",
    q: "How does an Artillery Survey Control Point differ from a Fixation Point?",
    a: "A Survey Control Point includes orientation bearings/azimuths in addition to coordinates and altitude; a Fixation Point has no orientation data",
    d: [
      "A Fixation Point includes orientation bearings; a Survey Control Point has only altitude",
      "A Survey Control Point is only for mortars; a Fixation Point is only for MLRS",
      "A Fixation Point uses MGRS grids; a Survey Control Point uses polar coordinates only"
    ],
    cite: "AArtyP-01(D) §5.2.1",
    exp: "A Fixation Point carries no orientation data; its prime function is to allow Inertial Navigation Systems (INS) to update their position fix."
  },
  {
    id: "doc-tle-05", topic: "tle",
    q: "What is the NATO survey accuracy standard for guns and rockets (except MLRS)?",
    a: "Orientation 1.0 mil PE, Fixation 20 m CEP, Altitude 10 m PE",
    d: [
      "Orientation 5.0 mil PE, Fixation 50 m CEP, Altitude 10 m PE",
      "Orientation 0.5 mil PE, Fixation 10 m CEP, Altitude 5 m PE",
      "Orientation 2.0 mil PE, Fixation 35 m CEP, Altitude 20 m PE"
    ],
    cite: "AArtyP-01(D) §5.2.2",
    exp: "If these standards (1.0 mil PE orientation, 20 m CEP fixation, 10 m PE altitude) are not achieved, the fact must be reported."
  },
  {
    id: "doc-tle-06", topic: "tle",
    q: "What is the NATO survey accuracy standard for MLRS?",
    a: "Fixation 35 m CEP and Altitude 10 m PE; only a fix is required because MLRS has a gyro laying system",
    d: [
      "Orientation 1.0 mil PE, Fixation 20 m CEP, and Altitude 10 m PE",
      "Orientation 5.0 mil PE, Fixation 50 m CEP, and Altitude 25 m PE",
      "Fixation 6 m CEP and Altitude 5 m PE with mandatory optical orientation"
    ],
    cite: "AArtyP-01(D) §5.2.2",
    exp: "Because MLRS uses an onboard gyro laying system, only position fixation (35 m CEP) and altitude (10 m PE) are required."
  },
  {
    id: "doc-tle-07", topic: "tle",
    q: "What is the standard grid datum for Survey Control Point data, and how many reference objects require recorded bearings?",
    a: "WGS 84; bearings in mils to at least 4 reference objects, with 2 between 100 and 500 meters away",
    d: [
      "ED50; bearings in degrees to at least 2 reference objects within 1,000 meters",
      "WGS 84; bearings in mils to at least 2 reference objects over 1,000 meters away",
      "Local grid; bearings in mils to at least 6 reference objects within 100 meters"
    ],
    cite: "AArtyP-01(D) §5.2.3",
    exp: "The Annex L pro forma uses WGS 84 and requires grid bearings in mils to at least four reference objects, two of which must be 100 to 500 m from the point."
  },
  {
    id: "doc-tle-08", topic: "tle",
    q: "What does Circular Error Probable (CEP) represent statistically?",
    a: "The radius of a circle around the true position with a 50% probability that a measured/calculated position falls inside it",
    d: [
      "The radius of a circle containing 90% of all measured positions",
      "The maximum possible error in meters for any single round fired",
      "The vertical height error exceeded 25% of the time"
    ],
    cite: "AArtyP-01(D) §5.2.2",
    exp: "Both PE and CEP represent 50% probability measures (CEP = 1.1774 sigma), whereas TLE categories use 90% probability (CE90)."
  },
  {
    id: "doc-tle-09", topic: "tle",
    q: "What is the single largest factor in determining miss distance, and how many TLE categories are defined in AArtyP-01(D)?",
    a: "Target Location Error (TLE); divided into 6 categories (CAT 1 best to CAT 6 worst)",
    d: [
      "Muzzle velocity error; divided into 4 categories (CAT 1 to CAT 4)",
      "Target Location Error (TLE); divided into 5 categories (CAT 1 to CAT 5)",
      "Meteorological drift; divided into 6 categories (CAT 1 to CAT 6)"
    ],
    cite: "AArtyP-01(D) §5.3.1–5.3.2",
    exp: "TLE is the difference between generated target coordinates and actual target location; it is classified into six categories from CAT 1 to CAT 6."
  },
  {
    id: "doc-tle-10", topic: "tle",
    q: "What does a CE90 of 6 meters mean?",
    a: "There is a 90% probability that the horizontal target coordinates are within 6 meters of the actual target",
    d: [
      "There is a 50% probability that the target is within 6 meters horizontally and vertically",
      "90% of fired artillery shells will land within 6 meters of the aimpoint",
      "The target altitude is accurate to within 6 meters 90% of the time"
    ],
    cite: "AArtyP-01(D) §5.3.2",
    exp: "CE90 is horizontal circular error at 90% confidence; VE90 is vertical error and SE90 is 3D spherical error."
  },
  {
    id: "doc-tle-11", topic: "tle",
    q: "What are the exact metric ranges for TLE CAT 1 and TLE CAT 2?",
    a: "CAT 1: 0 to 6 m (0 to 20 ft); CAT 2: 7 to 15 m (21 to 50 ft)",
    d: [
      "CAT 1: 0 to 10 m; CAT 2: 11 to 25 m",
      "CAT 1: 0 to 5 m; CAT 2: 6 to 20 m",
      "CAT 1: 0 to 15 m; CAT 2: 16 to 30 m"
    ],
    cite: "AArtyP-01(D) §5.3.3",
    exp: "Table 5.3.3 defines CAT 1 as 0–6 m (0–20 ft) and CAT 2 as 7–15 m (21–50 ft)."
  },
  {
    id: "doc-tle-12", topic: "tle",
    q: "What are the exact metric ranges for TLE CAT 3, CAT 4, CAT 5, and CAT 6?",
    a: "CAT 3: 16 to 30 m; CAT 4: 31 to 91 m; CAT 5: 92 to 305 m; CAT 6: >305 m",
    d: [
      "CAT 3: 16 to 50 m; CAT 4: 51 to 100 m; CAT 5: 101 to 300 m; CAT 6: >300 m",
      "CAT 3: 20 to 40 m; CAT 4: 41 to 100 m; CAT 5: 101 to 500 m; CAT 6: >500 m",
      "CAT 3: 16 to 30 m; CAT 4: 31 to 60 m; CAT 5: 61 to 200 m; CAT 6: >200 m"
    ],
    cite: "AArtyP-01(D) §5.3.3",
    exp: "In feet, CAT 3 is 51–100 ft (16–30 m), CAT 4 is 101–300 ft (31–91 m), CAT 5 is 301–1000 ft (92–305 m), and CAT 6 is >1001 ft (>305 m)."
  },
  {
    id: "doc-tle-13", topic: "tle",
    q: "What is required to produce TLE CAT 1 or CAT 2 target coordinates?",
    a: "Confirming and, if needed, adjusting FO/GPS instrument outputs using Target Coordinate Mensuration software",
    d: [
      "Plotting a 6-digit grid on a 1:50,000 paper map with a protractor",
      "Using a standard handheld GPS receiver without any external verification",
      "Firing one adjusting round and applying a laser rangefinder correction"
    ],
    cite: "AArtyP-01(D) §5.3.4",
    exp: "Target Coordinate Mensuration (TCM) confirms and adjusts FO and GPS-assisted instrument coordinates to achieve CAT 1 or CAT 2 accuracy."
  },
  {
    id: "doc-tle-14", topic: "tle",
    q: "How do increased air density and increased air humidity affect artillery projectile range?",
    a: "Both are inversely proportional to range: higher air density or higher humidity decreases projectile range",
    d: [
      "Higher air density increases range, while higher humidity has no effect",
      "Higher air density decreases range, while higher humidity increases range",
      "Both increase projectile range by providing extra aerodynamic lift"
    ],
    cite: "AArtyP-01(D) §5.4.1",
    exp: "Both denser air and more humid air increase friction on the projectile, reducing range. In practice, humidity effects are folded into temperature and density tables."
  },

  // ---------- 4. Targets & BDA (14) ----------
  {
    id: "doc-tgt-01", topic: "tgt",
    q: "What is the format of a standard NATO target number?",
    a: "Six characters: two letters followed by four digits (e.g. KT 1764)",
    d: [
      "Five characters: one letter followed by four digits (e.g. K 1764)",
      "Six characters: three letters followed by three digits (e.g. KTA 176)",
      "Eight characters: two letters followed by a six-digit grid"
    ],
    cite: "AArtyP-01(D) §2.2.2",
    exp: "The two-letter group indicates the originator or holding echelon, followed by four numeric positions."
  },
  {
    id: "doc-tgt-02", topic: "tgt",
    q: "What is the target number prefix 'Z' reserved for in NATO?",
    a: "Technical use by national Automatic Data Processing (ADP) systems, with second letters allocated to specific nations",
    d: [
      "Final Protective Fires and priority targets held at corps level",
      "Enemy high-value targets identified only by satellite imagery",
      "No-fire areas and restricted fire areas along multinational boundaries"
    ],
    cite: "AArtyP-01(D) §2.2.2 & Annex D",
    exp: "No nation has a permanent first letter except that 'Z' is reserved for national ADP systems (e.g. ZA France, ZB Germany, ZE USA, ZL Poland)."
  },
  {
    id: "doc-tgt-03", topic: "tgt",
    q: "What are the two subcategories of Planned Targets?",
    a: "Scheduled targets (fired at a specific time) and On-Call targets (planned in advance without a fixed firing time)",
    d: [
      "Unplanned targets and Unanticipated targets",
      "Point targets and Area targets",
      "Priority targets and Targets of Opportunity"
    ],
    cite: "AArtyP-01(D) §2.3.2",
    exp: "Both scheduled and on-call targets are known in advance and included in a fire plan to support the manoeuvre commander's objectives."
  },
  {
    id: "doc-tgt-04", topic: "tgt",
    q: "How do Unplanned and Unanticipated Targets of Opportunity differ?",
    a: "Unplanned targets are known to exist in the AO but not located/selected in time; Unanticipated targets are unknown or unexpected until detected",
    d: [
      "Unplanned targets are mobile; Unanticipated targets are always fortified structures",
      "Unplanned targets are engaged without clearance; Unanticipated targets require corps approval",
      "Unplanned targets are outside artillery range; Unanticipated targets are inside range"
    ],
    cite: "AArtyP-01(D) §2.3.2",
    exp: "Both are targets of opportunity for which fire was not planned, differing in whether they were already known to exist in the operational area."
  },
  {
    id: "doc-tgt-05", topic: "tgt",
    q: "How many Priority Targets or Final Protective Fires (FPF) may a single firing unit be assigned at one time?",
    a: "Only one priority target or one Final Protective Fire at a time",
    d: [
      "Up to three priority targets and one Final Protective Fire",
      "One priority target per gun in the battery",
      "Unlimited priority targets as long as only one is an FPF"
    ],
    cite: "AArtyP-01(D) §2.3.2",
    exp: "Because the firing unit prepares to the greatest extent possible to engage its priority target or FPF immediately, it can hold only one at a time."
  },
  {
    id: "doc-tgt-06", topic: "tgt",
    q: "What are the indicative radius and minimum grid accuracy on the target list for a Point Target?",
    a: "About 50 meters in radius, with a minimum 8-digit grid",
    d: [
      "About 100 meters in radius, with a minimum 6-digit grid",
      "About 25 meters in radius, with a mandatory 10-digit grid",
      "Less than 200 meters in length, with a minimum 6-digit grid"
    ],
    cite: "AArtyP-01(D) §2.3.3",
    exp: "A point target is roughly 50 m in radius and requires at least an 8-digit grid location on the target list."
  },
  {
    id: "doc-tgt-07", topic: "tgt",
    q: "How is a Circular Target defined and designated in AArtyP-01(D)?",
    a: "A circular or vague target with a radius of 100 meters or greater, designated by centre grid and radius",
    d: [
      "Any target under 50 meters in radius, designated by two flank grids",
      "A target over 200 meters wide, designated by four corner grids",
      "Any target engaged with an open sheaf, regardless of radius"
    ],
    cite: "AArtyP-01(D) §2.3.3",
    exp: "Circular targets have a radius ≥ 100 m and are designated by a centre grid and radius ≥ 100 m."
  },
  {
    id: "doc-tgt-08", topic: "tgt",
    q: "What dimensions distinguish a Linear Target from a Rectangular Target?",
    a: "Both are ≥ 200 m long; Linear is ≤ 100 m wide, whereas Rectangular is > 100 m wide",
    d: [
      "Linear is ≥ 100 m long and ≤ 50 m wide; Rectangular is ≥ 500 m long",
      "Linear is any target designated by centre grid; Rectangular always uses 2 grids",
      "Linear is ≤ 200 m long; Rectangular is > 200 m long and ≤ 100 m wide"
    ],
    cite: "AArtyP-01(D) §2.3.3",
    exp: "Linear targets (≥ 200 m long, ≤ 100 m wide) use 2 grids or centre/length/attitude; Rectangular targets (≥ 200 m long, > 100 m wide) use 4 grids or centre/length/width/attitude."
  },
  {
    id: "doc-tgt-09", topic: "tgt",
    q: "How is Target Attitude defined and expressed for linear and rectangular targets?",
    a: "Azimuth from grid north through the long axis, determined to the nearest 100 mils and always less than 3200 mils",
    d: [
      "Vertical slope of the target in degrees from 0 to 90",
      "Azimuth from the observer to the target center, expressed from 0 to 6400 mils",
      "Bearing perpendicular to the Gun-Target Line to the nearest 10 mils"
    ],
    cite: "AArtyP-01(D) §2.3.3",
    exp: "Because a line has two opposite directions 3200 mils apart, attitude is always expressed as the azimuth less than 3200 mils, rounded to the nearest 100 mils."
  },
  {
    id: "doc-tgt-10", topic: "tgt",
    q: "How do a Group of Targets and a Series of Targets differ?",
    a: "A Group is two or more targets fired simultaneously; a Series is targets or groups planned to be fired in a predetermined sequence",
    d: [
      "A Group is fired in sequence; a Series is fired simultaneously",
      "A Group cannot be attacked individually; a Series can only contain point targets",
      "A Group is planned by the FO; a Series can only be fired by naval gunfire"
    ],
    cite: "AArtyP-01(D) §2.3.3",
    exp: "Groups (designated by letter/number or nickname) are engaged simultaneously; Series (designated by a series name) are fired in sequence. Individual targets in either may still be attacked alone."
  },
  {
    id: "doc-tgt-11", topic: "tgt",
    q: "When is a Target Reference Point (TRP) marked using a numeric-only designation?",
    a: "If, and only if, there is no intent to engage it with indirect fire",
    d: [
      "Whenever it is planned as a Final Protective Fire",
      "Whenever it is located with an 8-digit grid",
      "Only when designated by a battalion FSO for artillery fire"
    ],
    cite: "AArtyP-01(D) §2.3.3",
    exp: "If a TRP is intended for indirect fire, the FSO recommends converting it to a standard target with the standard target symbol and 6-character target number."
  },
  {
    id: "doc-tgt-12", topic: "tgt",
    q: "In Annex J (Degree of Protection), what do Code 1 ('Standing') and Code 3 ('Mix Dug in') describe?",
    a: "Code 1: Half prone/half standing on first volley, all prone subsequent; Code 3: Prone first volley, dug in subsequent",
    d: [
      "Code 1: All standing on all volleys; Code 3: Half dug in, half under overhead cover",
      "Code 1: Prone on all volleys; Code 3: Dug in on all volleys",
      "Code 1: Personnel in vehicles; Code 3: Personnel in foxholes with overhead cover"
    ],
    cite: "AArtyP-01(D) Annex J",
    exp: "Annex J codes 1–6 tell the FDC how protected the target is on the first volley versus subsequent volleys so the best shell/fuze combination can be chosen."
  },
  {
    id: "doc-tgt-13", topic: "tgt",
    q: "In Annex J (Degree of Protection), what do Code 5 and Code 6 mean?",
    a: "Code 5: Dug In on all volleys; Code 6: Under Overhead Cover on all volleys",
    d: [
      "Code 5: Prone first volley, overhead cover subsequent; Code 6: Armored vehicles",
      "Code 5: Lightly armored vehicles; Code 6: Main battle tanks",
      "Code 5: Standing first volley, dug in subsequent; Code 6: Dug in on all volleys"
    ],
    cite: "AArtyP-01(D) Annex J",
    exp: "Code 5 ('Dug In') and Code 6 ('Overhead') represent targets already entrenched or under overhead cover from the very first volley."
  },
  {
    id: "doc-tgt-14", topic: "tgt",
    q: "In Annex K (BDA Definitions), what do Code 1, Code 6, and Code 10 denote?",
    a: "Code 1: Casualties to personnel in the open; Code 6: Casualties to personnel in foxholes; Code 10: Moderate damage to tanks, APCs, and SP artillery",
    d: [
      "Code 1: Severe damage to supply depots; Code 6: Moderate damage to bridges; Code 10: Casualties in tanks",
      "Code 1: Neutralization of infantry; Code 6: Destruction of bunkers; Code 10: Severe damage to helicopters",
      "Code 1: Casualties in wheeled vehicles; Code 6: Moderate damage to towed artillery; Code 10: Casualties in APCs"
    ],
    cite: "AArtyP-01(D) Annex K",
    exp: "Annex K standardizes 15 coded BDA definitions (1–6 personnel casualties, 7–12 moderate equipment/bridge damage, 13–15 severe depot/helicopter damage)."
  },

  // ---------- 5. Illum, Smoke & PGMs (14) ----------
  {
    id: "doc-mun-01", topic: "mun",
    q: "Who is responsible for troop safety and issuing warnings before emplacing artillery-delivered scatterable mines (SCATMIN)?",
    a: "The requesting unit or formation, based on SCATMINREP data provided by the delivery unit",
    d: [
      "Only the artillery firing battery that shoots the minefield",
      "The division engineer adviser alone, after the mines self-destruct",
      "The Forward Observer who adjusts the final volley"
    ],
    cite: "AArtyP-01(D) §6.1.3",
    exp: "The delivery unit provides predicted aim points, safety zone, and SCATMINREP, but troop safety and warning endangered units remain the requesting unit's responsibility."
  },
  {
    id: "doc-mun-02", topic: "mun",
    q: "When must the requesting unit repeat its SCATMIN warning to endangered friendly units?",
    a: "One hour before expiration of the minefield's laid life",
    d: [
      "15 minutes after the first mine impacts the ground",
      "24 hours after the minefield's laid life has expired",
      "Only if a friendly patrol requests to cross the minefield"
    ],
    cite: "AArtyP-01(D) §6.1.3",
    exp: "Repeating the warning one hour before laid-life expiration reduces risk and informs units when the minefield's effectiveness ceases."
  },
  {
    id: "doc-mun-03", topic: "mun",
    q: "How are target-of-opportunity SCATMIN minefields normally aimed and fuzed?",
    a: "Based on one aim point and fuzed for short Self Destruct",
    d: [
      "Based on four corner grids and fuzed for long Self Destruct",
      "Based on two aim points and fuzed for manual command detonation",
      "Fired without self-destruct fuzes to deny terrain permanently"
    ],
    cite: "AArtyP-01(D) §6.1.2",
    exp: "Target-of-opportunity SCATMIN missions use a single aim point and short self-destruct, and must allow reaction time for delivery and arming against mobile targets."
  },
  {
    id: "doc-mun-04", topic: "mun",
    q: "Who exercises command and control over battlefield illumination and smoke?",
    a: "The manoeuvre commander in the area (artillery staffs assist but do not own the policy or plan)",
    d: [
      "The supporting artillery battalion commander",
      "The Forward Observer on the ground without higher coordination",
      "The Fire Direction Center chief"
    ],
    cite: "AArtyP-01(D) §6.2.1–6.2.2, §6.3.1–6.3.2",
    exp: "Both illumination and smoke are command responsibilities exercised and coordinated by the manoeuvre commander in the area."
  },
  {
    id: "doc-mun-05", topic: "mun",
    q: "Why must illumination policies be coordinated with adjacent units along the FEBA?",
    a: "Uneven illumination can reveal friendly unit boundaries to the enemy and interfere with adjacent units' night observation equipment",
    d: [
      "Illumination rounds cannot be fired within 5 km of another unit's mortar platoon",
      "Infrared illumination is illegal without corps-level airspace clearance",
      "Adjacent units must fire simultaneously to keep flares airborne"
    ],
    cite: "AArtyP-01(D) §6.2.2",
    exp: "Uncoordinated illumination compromises concealment, exposes boundaries along the FEBA, and can degrade image intensification or thermal optics."
  },
  {
    id: "doc-mun-06", topic: "mun",
    q: "In the Illumination Plan table, what replaces the 'number of rounds' column and why?",
    a: "Mission duration in minutes (in Remarks), because round expenditure depends heavily on atmospheric conditions",
    d: [
      "Flare candlepower rating, because wind does not affect burn time",
      "Minimum safe distance, because illumination canisters pose fragmentation risk",
      "Trajectory angle, because illumination is always fired low angle"
    ],
    cite: "AArtyP-01(D) §6.2.4",
    exp: "Because wind and weather alter burn and drift rates, the Illumination Plan specifies duration in minutes rather than a fixed round count."
  },
  {
    id: "doc-mun-07", topic: "mun",
    q: "When should mortar illuminant or mortar smoke be used over cannon artillery?",
    a: "In unexpected situations where speed of illumination or obscuration is essential",
    d: [
      "For large, long-duration division-level smokescreens",
      "Whenever targets are beyond 15 km from the frontline",
      "Only when artillery batteries are out of high-explosive ammunition"
    ],
    cite: "AArtyP-01(D) §6.2.3, §6.3.3",
    exp: "Mortar illumination and smoke provide fast reaction for unexpected needs, while large or sustained screens require planned artillery stocks."
  },
  {
    id: "doc-mun-08", topic: "mun",
    q: "What are the four tactical uses of battlefield smoke listed in AArtyP-01(D)?",
    a: "Obscuration, screening, deception, and signalling",
    d: [
      "Suppression, destruction, neutralization, and marking",
      "Obscuration, illumination, registration, and counter-battery",
      "Screening, concealment, harassment, and interdiction"
    ],
    cite: "AArtyP-01(D) §6.3.2",
    exp: "AArtyP-01(D) defines four battlefield smoke roles: obscuring, screening, deception, and signalling."
  },
  {
    id: "doc-mun-09", topic: "mun",
    q: "What is the difference between Obscuring Smoke and Screening Smoke?",
    a: "Obscuring smoke is placed on or near the enemy to blind their observers; Screening smoke is a curtain between enemy OPs and friendly units to mask manoeuvre",
    d: [
      "Obscuring smoke is used only at night; Screening smoke is used only in daylight",
      "Obscuring smoke marks friendly positions; Screening smoke deceives the enemy",
      "Obscuring smoke uses white phosphorus only; Screening smoke uses HE only"
    ],
    cite: "AArtyP-01(D) §6.3.2",
    exp: "Obscuration goes directly on or near the adversary to suppress vision, whereas a screen sits between enemy observation and friendly movement."
  },
  {
    id: "doc-mun-10", topic: "mun",
    q: "What spatial data must be specified in a planned smokescreen task?",
    a: "Either one centre grid with length and direction, or the grids of the beginning and end of the smokescreen",
    d: [
      "Only a single 6-digit grid and the wind speed in knots",
      "Four corner grids and the target attitude in degrees",
      "Only the distance from the observer and desired number of rounds"
    ],
    cite: "AArtyP-01(D) §6.3.3",
    exp: "Planned smokescreen tasks specify grid/height plus either centre grid with length and direction, or the start and end grids of the screen."
  },
  {
    id: "doc-mun-11", topic: "mun",
    q: "How does a Trajectory Correctable Munition (TCM) work, and what does a Course Correcting Fuze add?",
    a: "TCM uses GPS/INS with canards or thrusters to steer in flight; a Course Correcting Fuze puts that guidance into the fuze to turn a 'dumb' shell into a TCM",
    d: [
      "TCM requires continuous laser designation from launch to impact; a Course Correcting Fuze only adjusts airburst height",
      "TCM fires submunitions with EFP warheads; a Course Correcting Fuze doubles maximum range",
      "TCM is guided solely by operator video link; a Course Correcting Fuze arms scatterable mines"
    ],
    cite: "AArtyP-01(D) §6.4.3",
    exp: "TCMs correct trajectory in flight via GPS/INS and steering surfaces; fitting a Course Correcting Fuze upgrades a conventional projectile to a TCM."
  },
  {
    id: "doc-mun-12", topic: "mun",
    q: "How does a Sensor Fuzed Submunition (SFSM) engage armored targets up to main battle tanks?",
    a: "A carrier shell expels submunitions that search the target area with sensors and fire an Explosively Forged Penetrator (EFP) onto individual targets",
    d: [
      "A single solid warhead tracks an encrypted laser beam onto one designated tank",
      "It scatters anti-tank mines across a 400-meter zone for 48 hours",
      "It relies on operator video lock-on to dive directly into a target"
    ],
    cite: "AArtyP-01(D) §6.4.3",
    exp: "SFSM carrier shells release intelligent sensor-fuzed submunitions capable of detecting individual armored vehicles and defeating them with high-penetration EFPs."
  },
  {
    id: "doc-mun-13", topic: "mun",
    q: "What post-launch control capability do Video Link Lock On Munitions give the operator?",
    a: "The operator receives video, locks on and arms the munition, and can abort or safely destroy it if the situation changes after launch",
    d: [
      "Once launched, the munition cannot be aborted and automatically strikes the last GPS grid",
      "The operator can only adjust the height of burst in 50-meter increments",
      "The munition requires a ground FO to paint the target with an infrared laser"
    ],
    cite: "AArtyP-01(D) §6.4.3",
    exp: "Man-in-the-loop video control lets the operator confirm target identity, minimize collateral damage, or safely abort/destroy the munition in flight."
  },
  {
    id: "doc-mun-14", topic: "mun",
    q: "What is the recommended AArtyP-01(D) procedure for an 'At My Command' (AMC) PGM fire mission?",
    a: "Do not load the projectile early; set the fuze after the command 'Fire' (since fuze-setter data expires) and inform the FO of the extra time required",
    d: [
      "Set the fuze and load the projectile immediately upon receiving the Warning Order",
      "Never use 'At My Command' with PGMs; always fire 'When Ready'",
      "Fire one conventional HE adjusting round before loading the PGM"
    ],
    cite: "AArtyP-01(D) §6.4.4",
    exp: "Target/trajectory data transferred by a fuze setter is valid only for a limited time, so the projectile should not be loaded early; the FDC advises the FO of the extra setting time."
  },

  // ---------- 6. Observer Roles (14) ----------
  {
    id: "doc-rol-01", topic: "rol",
    q: "What is the Joint Fire Support Element (JFSE) responsible for across all command levels?",
    a: "Overall planning, coordinating, and employing all allocated JFS assets; it is the single point of contact for JFS coordination",
    d: [
      "Operating artillery guns and computing ballistic firing data for batteries",
      "Controlling only fixed-wing Close Air Support missions at brigade level",
      "Conducting tactical logistics and ammunition resupply for infantry companies"
    ],
    cite: "AArtyP-01(D) §2.1.1",
    exp: "The JFSE integrates reconnaissance, ground-based fires, aviation, air, and naval fire support assets and advises commanders at every echelon."
  },
  {
    id: "doc-rol-02", topic: "rol",
    q: "At company level, what typically comprises a NATO Joint Fire Support Element (JFSE)?",
    a: "A Fire Support Officer (FSO) augmented with sub-elements such as an FO, JTAC, and/or Naval Fire Support Spotter",
    d: [
      "A battery commander, two gun sections, and a meteorological detachment",
      "Only untrained infantry observers linked directly to the brigade FDC",
      "A survey section, a radar team, and an engineer adviser"
    ],
    cite: "AArtyP-01(D) §2.1.1",
    exp: "In most NATO nations, the company JFSE is led by the FSO and tailored with terminal control sub-elements (FO, JTAC, Spotter) as allocated."
  },
  {
    id: "doc-rol-03", topic: "rol",
    q: "Who commands the company JFSE, and what is their primary responsibility?",
    a: "The Fire Support Officer (FSO); ensuring integration of the joint fire support plan with the scheme of manoeuvre during planning and execution",
    d: [
      "The senior Forward Observer; computing gun firing data for the mortar platoon",
      "The JTAC; prioritizing air missions over all ground-based artillery fires",
      "The company executive officer; approving all Emergency Calls For Fire"
    ],
    cite: "AArtyP-01(D) §2.1.2",
    exp: "The FSO commands the JFSE, advises the company commander on all fire support matters, directs terminal controllers, and links to higher-echelon JFSEs."
  },
  {
    id: "doc-rol-04", topic: "rol",
    q: "What is the primary duty of the Forward Observer (FO)?",
    a: "Act as the eyes of ground-based fire support: locate targets, and call for and adjust indirect ground-based fire support",
    d: [
      "Issue weapons release clearance to Close Air Support aircraft",
      "Write the brigade Illumination and Smoke Policy",
      "Operate the Fire Direction Center and issue Messages to Observer"
    ],
    cite: "AArtyP-01(D) §2.1.3",
    exp: "The FO is NATO-qualified (per Annex B) to execute safe and effective land-based fire support using AArtyP-01(D) procedures."
  },
  {
    id: "doc-rol-05", topic: "rol",
    q: "How can an additionally trained FO assist a JTAC during Close Air Support when the JTAC cannot see the target?",
    a: "By providing target information to the JTAC for CAS Type 2 and Type 3 controls, multiplying the JTAC's effective area of operations",
    d: [
      "By independently issuing Type 1 weapons release clearance to combat aircraft",
      "By replacing the JTAC completely whenever ground artillery is out of range",
      "By directing naval gunfire using ATP-3.3.2.1 procedures"
    ],
    cite: "AArtyP-01(D) §2.1.3",
    exp: "Trained FOs can observe a wide area and relay target information to one JTAC for Type 2 and Type 3 CAS controls."
  },
  {
    id: "doc-rol-06", topic: "rol",
    q: "Which NATO publications govern Close Air Support (CAS) and Naval Fire Support (NFS) procedures?",
    a: "ATP-3.3.2.1 for Close Air Support; ATP-04 for Naval Fire Support (and ATP-08 for amphibious TTP)",
    d: [
      "AArtyP-01(D) for both Close Air Support and Naval Fire Support",
      "ATP-97 for Close Air Support; STANAG 4635 for Naval Fire Support",
      "AArtyP-05 for Close Air Support; ATP-3.2.2 for Naval Fire Support"
    ],
    cite: "AArtyP-01(D) §2.1.4–2.1.5",
    exp: "AArtyP-01(D) governs land-based fire support, while CAS follows ATP-3.3.2.1 and Naval Fire Support follows ATP-04 (plus ATP-08 for amphibious TTP)."
  },
  {
    id: "doc-rol-07", topic: "rol",
    q: "Who is the only person cleared to provide terminal attack control and delivery clearance to CAS aircraft from the air?",
    a: "A certified and qualified JTAC Airborne [JTAC(A)] / FAC(A)",
    d: [
      "Any Forward Observer flying in a utility helicopter",
      "The company Fire Support Officer over VHF voice net",
      "A Naval Fire Support Spotter using ATP-04 procedures"
    ],
    cite: "AArtyP-01(D) §2.1.4",
    exp: "Because of fratricide risk in close proximity to friendly troops, only specially trained, certified JTAC/JTAC(A) personnel may grant CAS delivery clearance."
  },
  {
    id: "doc-rol-08", topic: "rol",
    q: "What is the NATO term for the Naval Fire Support (NFS) observer supporting ground troops?",
    a: "Spotter",
    d: [
      "Naval Liaison Officer",
      "Maritime Forward Air Controller",
      "All Arms Observer"
    ],
    cite: "AArtyP-01(D) §2.1.5",
    exp: "The Naval Fire Support observer for ground forces is called the Spotter; company JFSEs also carry responsibility for observing and controlling NFS."
  },
  {
    id: "doc-rol-09", topic: "rol",
    q: "Who is an All Arms Observer, and how do they differ from a Forward Observer?",
    a: "A service member trained to request ground-based fire support and adjust if needed, but not fully NATO-qualified as an FO",
    d: [
      "An untrained soldier who may only send Emergency Calls For Fire",
      "A NATO-qualified FO who is also certified as a JTAC and Spotter",
      "An artillery officer assigned exclusively to the brigade Fire Direction Center"
    ],
    cite: "AArtyP-01(D) §2.1.6",
    exp: "All Arms Observers can provide target information to an FO, call for fire using AArtyP-01(D) procedures, and adjust fire, without holding full FO qualification."
  },
  {
    id: "doc-rol-10", topic: "rol",
    q: "What is the operational concept behind employing multiple All Arms Observers?",
    a: "Multiple All Arms Observers observe a large battle area and liaise with one FO, multiplying that FO's effective area of operations",
    d: [
      "They replace the company FSO during defensive operations",
      "They independently authorize Danger Close missions without FDC oversight",
      "They each control one separate artillery battery directly"
    ],
    cite: "AArtyP-01(D) §2.1.6",
    exp: "Unit SOP defines whether an All Arms Observer's CFF goes directly to the FDC or through the JFSE; training helps prevent fratricide and collateral damage."
  },
  {
    id: "doc-rol-11", topic: "rol",
    q: "Who is an Untrained Observer, and what procedure applies when they request indirect fire?",
    a: "Anyone not MOS-qualified in requesting/adjusting indirect fire; the FDC assists them using Emergency Call For Fire (Annex C)",
    d: [
      "An FO whose 18-month NATO qualification expired last week; standard CFF applies",
      "Any infantry officer below company commander; they must route through a JTAC",
      "A Spotter calling land artillery; they use ATP-04 instead of AArtyP-01(D)"
    ],
    cite: "AArtyP-01(D) §2.1.7",
    exp: "Untrained observers often call under fire in critical situations; every FDC member must show close attention and initiative to guide their E-CFF and adjustment."
  },
  {
    id: "doc-rol-12", topic: "rol",
    q: "Under Annex B, how long is a Forward Observer's NATO qualification valid?",
    a: "18 months (after which the FO must remain current to stay qualified)",
    d: [
      "12 months",
      "24 months",
      "36 months"
    ],
    cite: "AArtyP-01(D) Annex B §B.2",
    exp: "NATO nations agree that an FO certified under Annex B is authorized to perform Calls For Fire for 18 months, and must maintain currency thereafter."
  },
  {
    id: "doc-rol-13", topic: "rol",
    q: "Under Annex B, who determines the required number of live fires and simulated fires for FO qualification?",
    a: "It is a national responsibility",
    d: [
      "NATO mandates exactly 12 live fires and 24 simulated fires per year",
      "The company FSO sets the number individually before each deployment",
      "AArtyP-01(D) requires live fire only; simulation is not accepted"
    ],
    cite: "AArtyP-01(D) Annex B §B.2",
    exp: "Annex B sets the minimum NATO qualification tasks, while the exact number of live and simulated fires and national regulations remain a national responsibility."
  },
  {
    id: "doc-rol-14", topic: "rol",
    q: "In Annex B, what do the four training and evaluation method codes A, LFX, SIM, and FTX stand for?",
    a: "Academics (lessons/test), Live Fire Exercise, Simulation, and Field Training Exercise",
    d: [
      "Artillery, Laser Fire Exercise, Standard Indirect Mission, and Fire Team Exercise",
      "Adjustment, Low-angle Fire, Survey Integration, and Forward Tactical Exercise",
      "Assessment, Light Forces Exercise, System Interface Mode, and Full Target Exercise"
    ],
    cite: "AArtyP-01(D) Annex B §B.3",
    exp: "Annex B Duty Areas (Planning, Preparation, Execution) specify which combination of A, LFX, SIM, and FTX evaluates each FO task."
  }
];
