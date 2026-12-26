import type { City, CityGuideLink, SourceLink } from "./locations";

// Rich content for cluster city pages. Every local fact is verified against the
// linked official or primary source; see references/published-pages.md.

type CityEntry = Omit<City, "stateSlug">;

export const sources = {
  texas811: { label: "Texas811: excavator notice requirements", url: "https://texas811.org/" },
  utilitiesCode251: { label: "Texas Utilities Code ch. 251, sec. 251.151", url: "https://statutes.capitol.texas.gov/Docs/UT/htm/UT.251.htm" },
  nwsDfwClimate: { label: "National Weather Service Fort Worth: Dallas/Fort Worth climate narrative", url: "https://www.weather.gov/fwd/dfw_narrative" },
  oshaAerialLifts: { label: "OSHA 29 CFR 1926.453, aerial lifts", url: "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1926/subpart-L/section-1926.453" },
  oshaMaterialHandling: { label: "OSHA 29 CFR 1926.602(d), powered industrial truck operator training", url: "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1926/subpart-O/section-1926.602" },
  arlingtonRowManual: { label: "City of Arlington Public Right-of-Way Permitting and Construction Manual (2026)", url: "https://www.arlingtontx.gov/files/assets/city/v/1/strategic-initiatives/documents/real-estate-services/right-of-way-permitting/arlington-row-manual-2026-update.pdf" },
  faaPart77: { label: "14 CFR 77.9, construction or alteration requiring FAA notice", url: "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-E/part-77/subpart-B/section-77.9" },
  faaForm7460: { label: "FAA Form 7460-1, Notice of Proposed Construction or Alteration", url: "https://www.faa.gov/documentLibrary/media/Form/FAA_Form_7460-1_052026.pdf" },
  irvingPlan: { label: "City of Irving, Imagine Irving Comprehensive Plan (2024 update)", url: "https://irvingtx.gov/corecode/storage/uber_resource/uploaded_pdfs/corecode/2024_%20Imagine%20Irving%20Comprehensive%20Plan_6_27_2024_edits_web_202406270822438228_5029.pdf" },
  irvingNoise: { label: "City of Irving Code ch. 22, Noise, sec. 22-3", url: "https://ecode360.com/45598628" },
  irvingRowCode: { label: "City of Irving Code, Right-of-Way Management", url: "https://ecode360.com/45701351" },
  irvingRowPermit: { label: "City of Irving Franchise Utility Construction Permit Application (ROW)", url: "https://irvingtx.gov/corecode/storage/uber_resource/uploaded_pdfs/corecode/FranchiseUtilityPermitApplication_10620.pdf" },
  planoTomorrowFaq: { label: "City of Plano, Plano Tomorrow comprehensive plan FAQ", url: "https://www.planotomorrow.org/235/Frequently-Asked-Questions" },
  planoTcp: { label: "City of Plano Traffic Control Plan Procedures and General Notes", url: "https://content.civicplus.com/api/assets/c54619d8-5548-4254-8ed1-7944575def53" },
  planoRow: { label: "City of Plano ROW Guidelines and Requirements for Right-of-Way Permits", url: "https://content.civicplus.com/api/assets/81530df0-a2a4-4b02-9139-cfdede821898" },
  planoNoise: { label: "City of Plano Code ch. 14, art. V, Noise (ordinance passed Aug. 11, 2025)", url: "https://plano.novusagenda.com/Agendapublic/AttachmentViewer.ashx?AttachmentID=20487&ItemID=10194" },
  usdaHoustonBlack: { label: "USDA NRCS: Houston Black, the Texas state soil", url: "https://www.twdb.texas.gov/conservation/education/doc/tx_State_soil.pdf" },
  usdaOsd: { label: "USDA NRCS Official Series Description: Houston Black", url: "https://soilseries.sc.egov.usda.gov/OSD_Docs/H/HOUSTON_BLACK.html" },
  oshaTrenching: { label: "OSHA trenching and excavation safety fact sheet", url: "https://www.osha.gov/sites/default/files/publications/TRENCH_EXCAVATION_FS.pdf" },
  tceqConstructionStormwater: { label: "TCEQ Stormwater General Permit for Construction Activities (TXR150000)", url: "https://www.tceq.texas.gov/permitting/stormwater/construction" },
  friscoPlan: { label: "City of Frisco 2040 Comprehensive Plan, Chapter 2: Land Use", url: "https://www.friscotexas.gov/DocumentCenter/View/36065/2040-Comp-Plan-Chapter-2PDF" },
  friscoRow: { label: "City of Frisco Right-of-Way permits", url: "https://www.friscotexas.gov/167/Right-of-Way" },
  friscoRowOrdinance: { label: "City of Frisco Ordinance No. 2025-05-30, Chapter 78 right-of-way amendments", url: "https://ecode360.com/FR6313/laws/LF2373258.pdf" },
  friscoLineLocates: { label: "City of Frisco Line Locates", url: "https://www.friscotexas.gov/1478/Line-Locates" },
  friscoGeneralNotes: { label: "City of Frisco Engineering Standards, General Notes (October 2025)", url: "https://www.friscotexas.gov/DocumentCenter/View/39415/2025-General-Notes-ONLY-PDF-Opens-in-New-Window" },
  friscoNoise: { label: "City of Frisco Code ch. 54, art. IV, Noise, sec. 54-90", url: "https://ecode360.com/38351335" },
  tshaFrisco: { label: "Handbook of Texas: Frisco, TX", url: "https://www.tshaonline.org/handbook/entries/frisco-tx" },
  mckinneyHistory: { label: "City of McKinney: McKinney's History", url: "https://www.mckinneytexas.org/122/History" },
  mckinneyPlan: { label: "City of McKinney, ONE McKinney 2040 Comprehensive Plan", url: "https://www.mckinneytexas.org/292/2040-Comprehensive-Plan" },
  mckinneyTownCenter: { label: "ONE McKinney 2040, Town Center District strategy", url: "https://www.mckinneytexas.org/DocumentCenter/View/35443" },
  mckinneyCoa: { label: "City of McKinney Historic Preservation: Certificate of Appropriateness FAQ", url: "https://www.mckinneytexas.org/faq.aspx?TID=50" },
  mckinneyCommercialGuide: { label: "City of McKinney Commercial Building Permit Guide", url: "https://www.mckinneytexas.org/DocumentCenter/View/361/New-Commercial-or-Additions-Submittal-Packet" },
  mckinneyRowManual: { label: "City of McKinney Right-of-Way Construction and Permitting Procedures Manual (effective July 1, 2025)", url: "https://www.mckinneytexas.org/DocumentCenter/View/36331/ROW-Construction-and-Permitting-Procedures-Manual-v-7125" },
  garlandEnvision: { label: "City of Garland, Envision Garland 2030 Comprehensive Plan", url: "https://www.garlandtx.gov/DocumentCenter/View/23463/Envision-Garland-2012" },
  garlandStrategicPlan: { label: "City of Garland, Garland on the Rise Strategic Plan 2026–2036", url: "https://garlandtx.gov/DocumentCenter/View/24242/Garland-on-the-Rise-Community-Brochure" },
  garlandPermitProcess: { label: "City of Garland Right-of-Way Permit Process", url: "https://www.garlandtx.gov/348/Permit-Process" },
  garlandRowDirectives: { label: "City of Garland Directives: Utility Registration, Permits, and Construction", url: "https://garlandtx.gov/DocumentCenter/View/591/Utility-Registration-Permits-and-Construction-PDF" },
  garlandRowChecklist: { label: "City of Garland Utility Construction Checklist (right-of-way)", url: "https://www.garlandtx.gov/DocumentCenter/View/20358/Utility-Construction-checklist" },
  garlandWorkingHours: { label: "City of Garland Ordinance No. 7079 (2019), construction working hours", url: "https://ecode360.com/GA6318/laws/LF2220209.pdf" },
  garlandPowerLight: { label: "Garland Power & Light: Line Locations (Call 811)", url: "https://www.gpltexas.org/residential/line-locations-call-811" },
  grandPrairieAbout: { label: "City of Grand Prairie: About Grand Prairie", url: "https://www.gptx.org/About-Grand-Prairie" },
  grandPrairieEngineeringPermits: { label: "City of Grand Prairie Engineering Permits", url: "https://www.gptx.org/Departments/Engineering/Engineering-Development-Services/Permit-Forms" },
  grandPrairieFranchisePermit: { label: "City of Grand Prairie Franchise Utility Permit: standards for construction in public right-of-way", url: "https://www.gptx.org/files/sharedassets/public/v/6/departments/engineering/documents/franchise-utility-permit-form.pdf" },
  grandPrairieCommercialGuide: { label: "City of Grand Prairie New Commercial Construction Project Guide", url: "https://www.gptx.org/files/sharedassets/public/v/1/departments/building-inspections/documents/new-commercial-const-packet.pdf" },
  mesquitePlan: { label: "City of Mesquite Comprehensive Plan (adopted Oct. 7, 2019)", url: "https://cityofmesquite.com/DocumentCenter/View/14187/Mesquite-Comprehensive-Plan-Adopted-October-7-2019" },
  mesquiteRow: { label: "City of Mesquite Code ch. 15, art. III, Rights-of-Way Rules and Regulations", url: "https://apps.cityofmesquite.com/city_secweb/ordinances/3422.pdf" },
  mesquiteNoise: { label: "City of Mesquite Noise Ordinance", url: "https://cityofmesquite.com/3475/Noise-Ordinance" },
  mesquiteAirport: { label: "City of Mesquite: Mesquite Metro Airport pilot information", url: "https://www.cityofmesquite.com/651/Pilot-Information" },
  carrolltonTransitCenter: { label: "City of Carrollton Transit Center (TC) Zoning District", url: "https://www.carrolltontxdevelopment.com/development/transit-oriented-development/transit-center-zoning-district" },
  carrolltonTod: { label: "City of Carrollton Transit Oriented Development", url: "https://www.carrolltontxdevelopment.com/development/transit-oriented-development" },
  carrolltonRow: { label: "City of Carrollton Code ch. 57, Right-of-Way Management Ordinance", url: "https://ecode360.com/45833391" },
  carrolltonNoise: { label: "City of Carrollton Code sec. 130.18, Unlawful noise", url: "https://ecode360.com/45836750" },
  richardsonEnhancementAreas: { label: "City of Richardson Enhancement Areas", url: "https://www.cor.net/departments/development-services/comprehensive-planning/enhancement-areas" },
  richardsonComprehensivePlan: { label: "City of Richardson Comprehensive Planning (Envision Richardson, 2024)", url: "https://www.cor.net/departments/development-services/comprehensive-planning-6014" },
  richardsonRow: { label: "City of Richardson Right-of-Way Permits", url: "https://www.cor.net/departments/capital-projects-engineering/right-of-way-permits" },
  richardsonNoise: { label: "City of Richardson Ordinance No. 4153 (2016), construction noise, sec. 13-75(9)", url: "https://mcclibraryfunctions.azurewebsites.us/api/ordinanceDownload/10221/783255/pdf" },
  oshaScissorLifts: { label: "OSHA interpretation letter (Aug. 1, 2000): scissor lifts are covered by the scaffold standards", url: "https://www.osha.gov/laws-regs/standardinterpretations/2000-08-01-0" },
  texasHighVoltage: { label: "Texas Health and Safety Code ch. 752, High Voltage Overhead Lines", url: "https://statutes.capitol.texas.gov/Docs/HS/htm/HS.752.htm" },

  denton2040: { label: "City of Denton: Denton 2040 Comprehensive Plan", url: "https://www.cityofdenton.com/772/Denton-2040-Comprehensive-Plan" },
  dentonNoise: { label: "City of Denton: Noise Ordinance Special Permit (construction hours, Code sec. 17-20(c)(3)(f))", url: "https://www.cityofdenton.com/1271/Noise-Ordinance-Special-Permit" },
  dentonRow: { label: "City of Denton: Right-of-Way Permits", url: "https://www.cityofdenton.com/937/Right-of-Way-Permits" },
  dentonDevHandbook: { label: "City of Denton Development Handbook (May 2026)", url: "https://www.cityofdenton.com/DocumentCenter/View/13997/Development-Handbook-PDF" },
  dentonDowntown: { label: "City of Denton: Design Downtown Denton Final Report", url: "https://www.cityofdenton.com/DocumentCenter/View/10959/Design-Downtown-Denton-Final-Report?bidId=" },
  lewisvilleLongRange: { label: "City of Lewisville: Long Range Plans", url: "https://www.cityoflewisville.com/city-hall/city-departments/planning/long-range-plans" },
  lewisvilleOldTown: { label: "City of Lewisville: Old Town Development", url: "https://www.ecodevlewisville.com/old-town/development" },
  lewisvilleRow: { label: "City of Lewisville: How to Apply for Right-of-Way Permit", url: "https://www.cityoflewisville.com/city-hall/city-departments/engineering/how-to-apply-for-right-of-way-permit" },
  allen2045: { label: "City of Allen: Allen 2045 Comprehensive Plan", url: "https://www.cityofallen.org/departments/community_development/planning_and_development/allen_2045_comprehensive_plan.php" },
  allenRow: { label: "City of Allen: Right-of-Way Management", url: "https://www.cityofallen.org/departments/engineering_and_traffic/right_of_way_management.php" },
  flowerMoundFaq: { label: "Town of Flower Mound Building Inspections FAQ (construction hours)", url: "https://www.flower-mound.com/167/FAQs" },
  flowerMoundLocates: { label: "Town of Flower Mound: Utility Line Locates", url: "https://www.flower-mound.com/2446/RowUtility-Locates" },
  flowerMoundLakeside: { label: "Town of Flower Mound: Lakeside Business District area plan", url: "https://www.flowermound.gov/DocumentCenter/View/8311/20-Area-Plans?bidId=" },
  mansfieldLandUse: { label: "City of Mansfield 2012 Land Use Plan", url: "https://www.mansfieldtexas.gov/DocumentCenter/View/766/Comprehensive-Land-Use-Plan-PDF" },
  mansfieldEngineering: { label: "City of Mansfield Engineering Services (ROW, grading and floodplain permits)", url: "https://www.mansfieldtexas.gov/364/Engineering-Services" },
  mansfieldElectricRow: { label: "City of Mansfield Electric and Street Light Design and Installation Guidelines (2021)", url: "https://www.mansfieldtexas.gov/DocumentCenter/View/9388/Electric-Design-Install-Guidelines---2021-PDF?bidId=" },
  nrhPermits: { label: "City of North Richland Hills: Permit Information (ROW, paving and contractor registration)", url: "https://www.nrhtx.com/1310/Permit-Information" },
  nrhConstructionHours: { label: "City of North Richland Hills: Authorized Construction Hours (Code sec. 98-61(b))", url: "https://www.nrhtx.com/618/Authorized-Construction-Hours" },
  nrhTransportationContext: { label: "City of North Richland Hills Transportation Plan, Chapter B: Current Context (HomeTown, Smithfield and Iron Horse TOD)", url: "https://www.nrhtx.com/DocumentCenter/View/9065/03---Chapter-B_Current-Context" },
  tshaRowlett: { label: "Handbook of Texas: Rowlett, TX", url: "https://www.tshaonline.org/handbook/entries/rowlett-tx" },
  rowlettRealize: { label: "City of Rowlett: Realize Rowlett 2020 Comprehensive Plan", url: "https://www.rowletttx.gov/1090/Realize-Rowlett-2020" },
  rowlettDevEngineering: { label: "City of Rowlett: Development Engineering (ROW, grading and floodplain)", url: "https://www.rowletttx.gov/1318/Development-Engineering" },
  tshaEuless: { label: "Handbook of Texas: Euless, TX", url: "https://www.tshaonline.org/handbook/entries/euless-tx" },
  eulessNoise: { label: "City of Euless Code ch. 46, art. VI, Noise, sec. 46-172(9)", url: "https://ecode360.com/39084057" },
  eulessBuilding: { label: "City of Euless: Building Construction and Permitting", url: "https://www.eulesstx.gov/departments/planning-and-economic-development/building-construction-and-permitting" },
  eulessEngineering: { label: "City of Euless: Engineering Division", url: "https://www.eulesstx.gov/departments/public-works-and-engineering/engineering" },
  tshaWylie: { label: "Handbook of Texas: Wylie, TX (Collin County)", url: "https://www.tshaonline.org/handbook/entries/wylie-tx-collin-county" },
  wylieConstructionHours: { label: "City of Wylie: Construction Hours (Ordinance No. 2024-31)", url: "https://www.wylietexas.gov/departments/building_inspection/construction_hours.php" },
  wylieEngineeringApplications: { label: "City of Wylie Engineering: Applications, Fees & Reports (Saturday work)", url: "https://www.wylietexas.gov/departments/engineering/applications_fees_reports.php" },
  wylieRow: { label: "City of Wylie Engineering: Right of Way", url: "https://www.wylietexas.gov/departments/engineering/right_of_way.php" },
  wylieEngineering: { label: "City of Wylie Engineering Department", url: "https://www.wylietexas.gov/departments/engineering/index.php" },
  wyliePlanning: { label: "City of Wylie Planning and Zoning (Envision Wylie Comprehensive Plan)", url: "https://www.wylietexas.gov/departments/planning/index.php" },
  tshaDesoto: { label: "Handbook of Texas: DeSoto, TX", url: "https://www.tshaonline.org/handbook/entries/desoto-tx" },
  desotoComprehensivePlan: { label: "City of DeSoto: Comprehensive Plan (adopted February 2024)", url: "https://www.desototexas.gov/495/Comprehensive-Plan" },
  desotoBuilding: { label: "City of DeSoto: Building Inspections (construction hours)", url: "https://www.desototexas.gov/462/Building-Inspections" },
  desotoGradingPermit: { label: "City of DeSoto Engineering Division Grading Permit (PDF)", url: "https://www.desototexas.gov/DocumentCenter/View/1138/Grading-Permit-PDF" },
  desotoRowApplication: { label: "City of DeSoto R.O.W. Permit Application and Conditions (PDF)", url: "https://www.desototexas.gov/DocumentCenter/View/1125/ROW-Application-Form-PDF" },
  desotoRow: { label: "City of DeSoto: Right of Way", url: "https://www.desototexas.gov/489/Right-of-Way" },
  tshaGrapevine: { label: "Handbook of Texas: Grapevine, TX (Tarrant County)", url: "https://www.tshaonline.org/handbook/entries/grapevine-tx-tarrant-county" },
  grapevineRowFaq: { label: "City of Grapevine Public Works: Right-of-Way permit FAQ", url: "https://www.grapevinetexas.gov/FAQ.aspx?QID=141" },
  grapevineRowNotes: { label: "City of Grapevine Right-of-Way Permitting Notes & Requirements (PDF)", url: "https://www.grapevinetexas.gov/DocumentCenter/View/45" },
  grapevineGeneralNotes: { label: "City of Grapevine Construction Standard Details, General Notes (PDF)", url: "https://www.grapevinetexas.gov/DocumentCenter/View/5621/Construction-Standard-Details" },
  tshaBedford: { label: "Handbook of Texas: Bedford, TX", url: "https://www.tshaonline.org/handbook/entries/bedford-tx" },
  bedfordGeneralNotes: { label: "City of Bedford General Construction Notes (PDF)", url: "https://www.bedfordtx.gov/DocumentCenter/View/10989/General-Construction-Notes" },
  bedfordRowOrdinance: { label: "City of Bedford Ordinance No. 17-3204 (2017), Chapter 96 Right-of-Way Management", url: "https://mcclibraryfunctions.azurewebsites.us/api/ordinanceDownload/14937/845485/pdf" },
  bedfordPermits: { label: "City of Bedford: Permits, Applications, and Information", url: "https://www.bedfordtx.gov/185/Permits-Applications-and-Information" },
  tshaCedarHill: { label: "Handbook of Texas: Cedar Hill, TX (Dallas County)", url: "https://www.tshaonline.org/handbook/entries/cedar-hill-tx-dallas-county" },
  cedarHillNature: { label: "City of Cedar Hill: Nature & Open Space", url: "https://cedarhilltx.com/2905/Nature-Open-Space" },
  cedarHillPreCon: { label: "City of Cedar Hill Public Works Pre-Construction Packet and ROW Permit Conditions (PDF)", url: "https://www.cedarhilltx.com/DocumentCenter/View/32234/Pre-Construction-Packet-2019-PDF" },
  cedarHillForms: { label: "City of Cedar Hill Engineering: Forms, Permits and ROW permits", url: "https://www.cedarhilltx.com/658/Forms-Permits-Instructions" },
  tshaBurleson: { label: "Handbook of Texas: Burleson, TX", url: "https://www.tshaonline.org/handbook/entries/burleson-tx" },
  burlesonChisholmSummit: { label: "City of Burleson: Chisholm Summit", url: "https://www.burlesontx.com/2309/Chisholm-Summit" },
  burlesonRow: { label: "City of Burleson: Right-of-Way Permits", url: "https://www.burlesontx.com/919/Right-of-Way-Permits" },
  burlesonRowApplication: { label: "City of Burleson ROW Permit Application and Locate Request", url: "https://www.burlesontx.com/FormCenter/Public-Works-6/ROW-Permit-Application-136" },
  burlesonNoise: { label: "City of Burleson Code of Ordinances sec. 34-191, Noise (construction work)", url: "https://ecode360.com/39930276" },
  burlesonForms: { label: "City of Burleson Development Engineering: Forms & Checklists", url: "https://www.burlesontx.com/495/Forms-Checklists" },
  tshaRockwall: { label: "Handbook of Texas: Rockwall, TX (Rockwall County)", url: "https://www.tshaonline.org/handbook/entries/rockwall-tx-rockwall-county" },
  rockwallConstructionNotes: { label: "City of Rockwall Construction Notes (Ordinance 05-45 working hours; inspections) (PDF)", url: "https://www.rockwall.com/documents/engineering/City%20Construction%20Notes.pdf" },
  rockwallFill: { label: "City of Rockwall Fill Material Request Form and instructions (PDF)", url: "https://ra.rockwall.com/documents/Engineering/FillRequestrev2004_000.pdf" },
  rockwallEngineering: { label: "City of Rockwall Engineering (ROW portal, floodplain, Saturday work requests)", url: "https://www.rockwall.com/engineering.asp" },
  rockwallTakeline: { label: "City of Rockwall Building Inspections: Takeline (Lake Ray Hubbard)", url: "https://www.rockwall.com/buildinginspections_takeline.asp" },
  tshaLittleElm: { label: "Handbook of Texas: Little Elm, TX", url: "https://www.tshaonline.org/handbook/entries/little-elm-tx" },
  littleElmRow: { label: "Town of Little Elm: Right-of-Way Permits", url: "https://www.littleelm.gov/365/Construction-Permit" },
  littleElmEds: { label: "Town of Little Elm Engineering Design Standards (2024 revision) (PDF)", url: "https://www.littleelm.gov/DocumentCenter/View/19580/Engineering-Design-Standards-24-Revision" },
  littleElmHandbook: { label: "Town of Little Elm Development Handbook (2024) (PDF)", url: "https://www.littleelm.gov/DocumentCenter/View/19811/2024-Little-Elm-Development-Handbok-v11" },
  tshaHaltomCity: { label: "Handbook of Texas: Haltom City, TX", url: "https://www.tshaonline.org/handbook/entries/haltom-city-tx" },
  haltomRowPermit: { label: "City of Haltom City: Right-of-Way Utility Construction Permit (PDF)", url: "https://haltomcitytx.com/DocumentCenter/View/959/Right-of-Way-Utility-Construction-Permit-PDF" },
  tshaKeller: { label: "Handbook of Texas: Keller, TX", url: "https://www.tshaonline.org/handbook/entries/keller-tx" },
  kellerHours: { label: "City of Keller: Allowable Construction Hours", url: "https://www.cityofkeller.com/services/code-compliance/allowable-construction-hours" },
  kellerFaq: { label: "City of Keller Building Inspections: Frequently Asked Questions", url: "https://www.cityofkeller.com/services/community-development/building-inspections/frequently-asked-questions" },
  tshaTheColony: { label: "Handbook of Texas: The Colony, TX", url: "https://www.tshaonline.org/handbook/entries/colony-tx" },
  theColonyEdm: { label: "City of The Colony Engineering Design Manual and Checklists (PDF)", url: "https://www.thecolonytx.gov/DocumentCenter/View/405/Engineering-Design-Manual-and-Checklists-PDF" },
  theColonyNoise: { label: "City of The Colony Ordinance No. 2014-2053 (noise; construction equipment 10 p.m.–7 a.m.) (PDF)", url: "https://mcclibraryfunctions.azurewebsites.us/api/ordinanceDownload/13892/634646/pdf" },
  tshaCoppell: { label: "Handbook of Texas: Coppell, TX", url: "https://www.tshaonline.org/handbook/entries/coppell-tx" },
  coppellRowPermit: { label: "City of Coppell Right-of-Way Use Permit Application (PDF)", url: "https://coppelltx.gov/DocumentCenter/View/793/Right-of-Way-Use-Permit-PDF" },
  coppellCommercial: { label: "City of Coppell Commercial Construction Requirements (PDF)", url: "https://coppelltx.gov/DocumentCenter/View/4962/Commercial-Construction-All-Types" },
  coppellEngineering: { label: "City of Coppell Engineering Permits", url: "https://coppelltx.gov/441/Engineering-Permits" },
  tshaLancaster: { label: "Handbook of Texas: Lancaster, TX (Dallas County)", url: "https://www.tshaonline.org/handbook/entries/lancaster-tx-dallas-county" },
  lancasterRowCode: { label: "City of Lancaster Code ch. 24, art. 24.09, div. 2, Right-of-Way Management", url: "https://ecode360.com/38712781" },
  lancasterRowInfo: { label: "City of Lancaster Engineering: ROW Permits general information (PDF)", url: "https://www.lancaster-tx.com/DocumentCenter/View/2759" },
  lancasterGrading: { label: "City of Lancaster Grading Permit Form (PDF)", url: "https://www.lancaster-tx.com/DocumentCenter/Home/View/2798" },
  lancasterErosion: { label: "City of Lancaster Construction Site Erosion Control (PDF)", url: "https://www.lancaster-tx.com/DocumentCenter/Home/View/2766" },
  lancasterFloodplain: { label: "City of Lancaster Floodplain Development Guidelines (PDF)", url: "https://www.lancaster-tx.com/DocumentCenter/View/3371" },
  lancasterNoise: { label: "City of Lancaster Code art. 14.04, Noise", url: "https://ecode360.com/38713210" },
  lancasterDevHandbook: { label: "City of Lancaster Development Handbook (updated Aug. 19, 2024) (PDF)", url: "https://www.lancaster-tx.com/DocumentCenter/View/18286/Development-Handbook---Updated-08-19-2024" },
  tshaWaxahachie: { label: "Handbook of Texas: Waxahachie, TX", url: "https://www.tshaonline.org/handbook/entries/waxahachie-tx" },
  censusWaxahachie: { label: "U.S. Census Bureau QuickFacts: Waxahachie city, Texas", url: "https://www.census.gov/quickfacts/waxahachiecitytexas" },
  waxahachieGrading: { label: "City of Waxahachie: Construction Activities & Grading", url: "https://www.waxahachietx.gov/417/Construction-Activities-Grading" },
  waxahachieFloodplain: { label: "City of Waxahachie: Development in the Floodplain", url: "https://www.waxahachietx.gov/411/Development-in-the-Floodplain" },
  waxahachieDevelopment: { label: "City of Waxahachie: Development & Construction", url: "https://www.waxahachietx.gov/507/Development-Construction" },
  waxahachiePermits: { label: "City of Waxahachie Public Works: Permits & Forms", url: "https://www.waxahachietx.gov/413/Permits-Forms" },
  waxahachieThoroughfare: { label: "City of Waxahachie Thoroughfare Standards and Pavement Design Methods (PDF)", url: "https://www.waxahachietx.gov/DocumentCenter/View/777/Thoroughfare-Standards-and-Pavement-Design-Methods-PDF" },
  tshaDuncanville: { label: "Handbook of Texas: Duncanville, TX", url: "https://www.tshaonline.org/handbook/entries/duncanville-tx" },
  duncanvilleRow: { label: "City of Duncanville Public Works: Right-of-Way Permits", url: "https://www.duncanvilletx.gov/178/Right-of-Way-Permits" },
  duncanvilleRowInspections: { label: "City of Duncanville Right-of-Way Inspections Process & FAQ (PDF)", url: "https://www.duncanvilletx.gov/DocumentCenter/View/1587" },
  duncanvilleRowChecklist: { label: "City of Duncanville Right of Way Application Checklist (PDF)", url: "https://www.duncanvilletx.gov/DocumentCenter/View/1586" },
  duncanvilleEngineering: { label: "City of Duncanville Public Works: Administration & Engineering", url: "https://www.duncanvilletx.gov/176/Administration-Engineering" },
  duncanvilleNoise: { label: "City of Duncanville Ordinance No. 1794R (Feb. 1, 2022), sec. 12-3 loud and raucous noise (PDF)", url: "https://mcclibraryfunctions.azurewebsites.us/api/ordinanceDownload/13711/1132456/pdf" },
  tshaHurst: { label: "Handbook of Texas: Hurst, TX", url: "https://www.tshaonline.org/handbook/entries/hurst-tx" },
  hurstRow: { label: "City of Hurst: Right-of-Way & Construction Permitting", url: "https://www.hursttx.gov/about-us/departments/public-works/engineering-construction/right-of-way-construction-permitting" },
  hurstPwFaq: { label: "City of Hurst Public Works: Frequently Asked Questions", url: "https://www.hursttx.gov/about-us/departments/public-works/frequently-asked-questions" },
  hurstForms: { label: "City of Hurst Engineering: Forms, Regulations and Fees", url: "https://www.hursttx.gov/about-us/departments/public-works/engineering-construction/engineering-forms-regulations-and-fees" },
  hurstEngChecklist: { label: "City of Hurst Final Plat and Final Engineering Plans Checklist (PDF)", url: "https://www.hursttx.gov/home/showpublisheddocument/9754/638259838713900000" },
  tshaFarmersBranch: { label: "Handbook of Texas: Farmers Branch, TX", url: "https://www.tshaonline.org/handbook/entries/farmers-branch-tx" },
  farmersBranchRow: { label: "City of Farmers Branch Right-of-Way Permit General Permit Provisions (PDF)", url: "https://content.civicplus.com/api/assets/tx-farmersbranch/9faa2e43-2749-40f1-8db2-be0e74a6c48f/rights-of-way-general-permit-provisions-pdf-.pdf?scope=all&sq=27d3b73b-8d77-75c5-99c5-f85d3ce55e26" },
  farmersBranchNoise: { label: "City of Farmers Branch Ordinance No. 3839 (Dec. 12, 2023), sec. 34-248 construction (PDF)", url: "https://mcclibraryfunctions.azurewebsites.us/api/ordinanceDownload/12996/1253268/pdf" },
  farmersBranchEngineering: { label: "City of Farmers Branch Engineering", url: "https://www.farmersbranchtx.gov/engineering" },
  mesaEds: { label: "City of Mesa Engineering & Design Standards (Oct. 2023, PDF)", url: "https://www.mesaaz.gov/files/assets/public/v/2/business-development/engineering/designstandards/2023engdesignstandards.pdf" },
  mesaRowGroup: { label: "City of Mesa: Right of Way Management Group", url: "https://www.mesaaz.gov/Business-Development/Right-of-Way-Management-Group" },
  mesaTtcPermits: { label: "City of Mesa: Temporary Traffic Control Permits", url: "https://www.mesaaz.gov/Business-Development/Temporary-Traffic-Control-Permits" },
  mesaTtcManual: { label: "City of Mesa Temporary Traffic Control Manual (PDF)", url: "https://www.mesaaz.gov/files/assets/public/v/2/business-development/ttc/temporary-traffic-control-manual.pdf" },
  mesaNoise: { label: "Mesa City Code Title 6, Ch. 12 (Ord. 5750), secs. 6-12-3 and 6-12-6 noise (PDF)", url: "https://mcclibraryfunctions.azurewebsites.us/api/ordinanceDownload/15749/1188566/pdf" },
  mesaGateway: { label: "Select Mesa (City of Mesa Office of Economic Development): Gateway Area", url: "https://selectmesa.com/business-districts-maps/gateway-area/" },
  mesaErtc: { label: "Select Mesa: Elliot Road Technology Corridor / Overlay Opt-In", url: "https://selectmesa.com/business-environment/incentives-programs/mesa-incentives-programs/elliot-road-technology-corridor/" },
  tempeRowPermits: { label: "City of Tempe: Right-of-Way Permits", url: "https://www.tempe.gov/government/public-works/engineering/right-of-way-permits" },
  tempeUtilityPermits: { label: "City of Tempe: Utility Plan Review & Inspection", url: "https://www.tempe.gov/government/public-works/engineering/utility-plan-review-inspection" },
  tempeEngFees: { label: "Tempe City Code Appendix A, sec. 29-19 engineering fees and permit terms (PDF)", url: "https://mcclibraryfunctions.azurewebsites.us/api/ordinanceDownload/15458/1294770/pdf" },
  tempeOffHours: { label: "City of Tempe: Off Hours Construction Application", url: "https://www.tempe.gov/government/city-manager-s-office/neighborhood-services/off-hours-construction-application" },
  tempeNoiseCode: { label: "Tempe City Code Ch. 20, sec. 20-8 construction of buildings and projects", url: "https://library.municode.com/az/tempe/codes/city_code?nodeId=CH20NO" },
  tempeStreetPermits: { label: "City of Tempe Transportation: Permits (barricading, haul, oversize/overweight)", url: "https://www.tempe.gov/government/transportation-and-sustainability/transportation/permits" },
  valleyMetroAccess: { label: "Valley Metro Track Access: Access permit requests", url: "https://rwp.valleymetro.org/Home/Access" },
  arsExcavation: { label: "A.R.S. 40-360.22, excavations and underground facility marking", url: "https://www.azleg.gov/ars/40/00360-22.htm" },
  arsSummerHours: { label: "A.R.S. 9-500.52, summertime construction hours", url: "https://www.azleg.gov/ars/9/00500-52.htm" },
  maricopaDustPermit: { label: "Maricopa County Air Quality: Do I Need an Air Permit? (Rule 310 Dust Control Permit)", url: "https://www.maricopa.gov/2274/Do-I-Need-an-Air-Permit" },
  fortCollinsEngPermits: { label: "City of Fort Collins: Engineering Permits", url: "https://www.fortcollins.gov/Business/Permits-and-Licensing/Other-Licenses-and-Permits/Engineering-Permits" },
  fortCollinsCodeCompliance: { label: "City of Fort Collins: Code Compliance (construction noise, dust, required recycling, idling)", url: "https://www.fortcollins.gov/Services/Housing/In-Your-Neighborhood/Code-Compliance" },
  colorado811Excavators: { label: "Colorado 811: Professional Excavators", url: "https://www.colorado811.org/professional-excavators" },
  tshaMidlothian: { label: "Handbook of Texas: Midlothian, TX", url: "https://www.tshaonline.org/handbook/entries/midlothian-tx" },
  midlothianHistory: { label: "City of Midlothian: After World War II (Austin Escarpment and cement plants)", url: "https://midlothian.tx.us/210/After-World-War-II" },
  midlothianEngOrdinances: { label: "City of Midlothian: Engineering Ordinances", url: "https://midlothian.tx.us/224/Engineering-Ordinances" },
  midlothianRow: { label: "City of Midlothian Right-of-Way Construction Ordinance No. 2019-02 (PDF)", url: "https://midlothian.tx.us/DocumentCenter/View/402/Right-of-Way-Construction-Ordinance" },
  midlothianEagleFord: { label: "City of Midlothian Ordinance No. 2010-28, Special Design and Construction Standards for the Eagle Ford Group (PDF)", url: "https://midlothian.tx.us/DocumentCenter/View/1089" },
  midlothianEscarpment: { label: "City of Midlothian Escarpment Development Regulations, Ordinance No. 2004-66 (PDF)", url: "https://midlothian.tx.us/DocumentView.asp?DID=374" },
  midlothianPublicWorks: { label: "City of Midlothian: Public Works (utility line location)", url: "https://midlothian.tx.us/19/Public-Works" },
  tshaCleburne: { label: "Handbook of Texas: Cleburne, TX", url: "https://www.tshaonline.org/handbook/entries/cleburne-tx" },
  cleburneConstruction: { label: "City of Cleburne Public Works: Construction Phase (working hours, contractor responsibilities)", url: "https://www.cleburne.net/1263/Construction-Phase" },
  cleburneRow: { label: "City of Cleburne: Right-of-Way (ROW) and Easements", url: "https://www.cleburne.net/1212/Right-of-Way-ROW-and-Easements" },
  cleburneRowCode: { label: "City of Cleburne Code ch. 157, Management of the Right-of-Way (secs. 157.08 and 157.10)", url: "https://codelibrary.amlegal.com/codes/cleburne/latest/cleburne_tx/0-0-0-14188" },
  southlakeRowInspections: { label: "City of Southlake: Right of Way and Easement Inspections", url: "https://www.cityofsouthlake.com/4035/Right-of-Way-and-Easement-Inspections" },
  southlakeRowPermit: { label: "City of Southlake Right of Way Permit for Franchise Utilities (rev. 12/2022, PDF)", url: "https://www.cityofsouthlake.com/DocumentCenter/View/38380/Right-of-Way-Permit-Form-Revision_201905231525411533" },
  southlakeCommercialGuidelines: { label: "City of Southlake Commercial Construction Guidelines (Feb. 2026, PDF)", url: "https://www.cityofsouthlake.com/DocumentCenter/View/45717/Commercial-Construction-Guidelines" },
  southlakeSepticToSewer: { label: "City of Southlake: Moving from Septic to Sewer", url: "https://www.cityofsouthlake.com/188/How-Do-I-Move-from-Septic-to-Sewer" },
  southlakeSepticAbandon: { label: "City of Southlake: Step 3, Abandoning Your Existing Septic System", url: "https://www.cityofsouthlake.com/706/Step-3" },
  tshaWeatherford: { label: "Handbook of Texas: Weatherford, TX", url: "https://www.tshaonline.org/handbook/entries/weatherford-tx" },
  weatherfordRow: { label: "City of Weatherford Code Title IX, ch. 14, public rights-of-way (Ord. 759-2016-05 as amended by 857-2017-41, PDF)", url: "https://weatherford.granicus.com/MetaViewer.php?clip_id=1720&meta_id=93193&view_id=6" },
  weatherfordEdcm: { label: "City of Weatherford Engineering Design and Construction Manual (Jan. 2020, PDF)", url: "https://weatherfordtx.gov/DocumentCenter/View/17159/Engineering-Design-and-Construction-Manual-Final" },
  weatherfordDriveApproach: { label: "City of Weatherford: Drive Approach Permits", url: "https://weatherfordtx.gov/114/Drive-Approach-Permits" },
  weatherfordElectric: { label: "City of Weatherford: Weatherford Electric", url: "https://www.weatherfordtx.gov/241/Electric-Utilities" },
  weatherfordUtilityEmergencies: { label: "City of Weatherford: Utility Emergencies (electric and gas providers)", url: "https://weatherfordtx.gov/2941/Utility-Emergencies" },
  prosperRow: { label: "Town of Prosper: Right-of-Way", url: "https://www.prospertx.gov/560/Right-of-Way" },
  prosperRowPrecon: { label: "Town of Prosper ROW Pre-Construction Policy and permit conditions (PDF)", url: "https://www.prospertx.gov/DocumentCenter/View/2442/ROW-PRECON-HANDOUT" },
  prosperGeneralNotes: { label: "Town of Prosper General Construction Notes, rev. June 2020 (PDF)", url: "https://www.prospertx.gov/DocumentCenter/View/892/General-Construction-Notes--Updated-July-2020-PDF" },
  censusProsper: { label: "U.S. Census Bureau QuickFacts: Prosper town, Texas", url: "https://www.census.gov/quickfacts/fact/table/prospertowntexas/POP010220" },
  tshaProsper: { label: "Handbook of Texas: Prosper, TX", url: "https://www.tshaonline.org/handbook/entries/prosper-tx" },
  saRowPermits: { label: "City of San Antonio Public Works: Right-of-Way (ROW) Permits", url: "https://www.sa.gov/Directory/Departments/PWD/ROW-Permits" },
  saRowPermitTypes: { label: "City of San Antonio Public Works: ROW Permit Types", url: "https://www.sa.gov/Directory/Departments/PWD/ROW-Permits/Types" },
  saTreePreservation: { label: "City of San Antonio Development Services: Tree Preservation", url: "https://www.sa.gov/Directory/Departments/DSD/Constructing/Preservation-Conservation/Tree-Preservation" },
  sawsAquiferProtection: { label: "San Antonio Water System: Aquifer Protection and Evaluation", url: "https://www.saws.org/protecting-our-environment/water-resource-compliance-protection/aquifer_protection/" },
  tceqEdwardsAquifer: { label: "TCEQ: Edwards Aquifer Protection Program", url: "https://www.tceq.texas.gov/permitting/eapp" },
  austinRowPermits: { label: "Austin Transportation and Public Works: Right-of-Way Permits", url: "https://www.austintexas.gov/transportation-public-works/right-way-row-permits" },
  austinRowContractors: { label: "Austin Transportation and Public Works: Right-of-Way Contractors (insurance, bond, license)", url: "https://www.austintexas.gov/transportation-public-works/right-way-contractors" },
  austinCityArborist: { label: "Austin Development Services: City Arborist (Protected and Heritage trees)", url: "https://www.austintexas.gov/development-services/city-arborist" },
  houstonStreetCut: { label: "Houston Permitting Center: Scheduled Excavation Permit (Street Cut Permit/Steel Plate)", url: "https://www.houstonpermittingcenter.org/hpwoce1001" },
  houstonScpsHelp: { label: "Houston Public Works: Street Cut Permit System help", url: "https://geopermit.houstontx.gov/scps2/scpshelp/scpshelp.html" },
  houstonObstructions: { label: "Houston Permitting Center: Roadway and Sidewalk Obstructions (mobility permit)", url: "https://www.houstonpermittingcenter.org/hpwmp1001" },
  houstonObstructionRules: { label: "City of Houston Sidewalk and Roadway Obstructions and Impairments Ordinance Rules and Regulations (PDF)", url: "https://www.houstonpermittingcenter.org/media/1236/download?inline=" },
  houstonFloodplainOffice: { label: "Houston Public Works: Floodplain Management Office", url: "https://www.houstonpermittingcenter.org/office-city-engineer/floodplain-management-office" },
  houstonFillGrade: { label: "Houston Permitting Center: Fill & Grade permit (HPWFMO1020)", url: "https://www.houstonpermittingcenter.org/hpwfmo1020" },
  houstonNoiseCode: { label: "Houston Code of Ordinances Ch. 30, Noise and Sound Level Regulation (sec. 30-16)", url: "https://library.municode.com/tx/houston/codes/code_of_ordinances?nodeId=COOR_CH30NOSOLERE" },
  tshaGreenville: { label: "Handbook of Texas: Greenville, TX (Hunt County)", url: "https://www.tshaonline.org/handbook/entries/greenville-tx-hunt-county" },
  censusGreenville: { label: "U.S. Census Bureau QuickFacts: Greenville city, Texas", url: "https://www.census.gov/quickfacts/fact/table/greenvillecitytexas/POP010220" },
  greenvilleRowPolicy: { label: "City of Greenville ROW Construction Policy, v1.0, Aug. 2026 (PDF)", url: "https://www.greenvilletx.gov/DocumentCenter/View/29450/ROW-Construction-Policy" },
  greenvilleStreetClosings: { label: "Greenville City Code Art. 22.09, Street Closings and Barricades", url: "https://ecode360.com/39598594" },
  tshaSachse: { label: "Handbook of Texas: Sachse, TX", url: "https://www.tshaonline.org/handbook/entries/sachse-tx" },
  censusSachse: { label: "U.S. Census Bureau QuickFacts: Sachse city, Texas", url: "https://www.census.gov/quickfacts/fact/table/sachsecitytexas/POP010220" },
  sachseRowPacket: { label: "City of Sachse ROW permit packet (PDF)", url: "https://www.cityofsachse.com/DocumentCenter/View/3908/ROW-Packet" },
  sachseConstructionDetails: { label: "City of Sachse Standard Construction Details, general notes (PDF)", url: "https://www.cityofsachse.com/DocumentCenter/View/11450/City-of-Sachse---Standard-Construction-Details" },
  sachseDesignManual: { label: "City of Sachse Engineering Design Manual 2026 (PDF)", url: "https://www.cityofsachse.com/DocumentCenter/View/12610/Engineering-Design-Manual-2026" },
  sachseNoise: { label: "Sachse City Code Ch. 6, noise provisions", url: "https://ecode360.com/39969238" },
  tshaColleyville: { label: "Handbook of Texas: Colleyville, TX", url: "https://www.tshaonline.org/handbook/entries/colleyville-tx" },
  censusColleyville: { label: "U.S. Census Bureau QuickFacts: Colleyville city, Texas", url: "https://www.census.gov/quickfacts/fact/table/colleyvillecitytexas/POP010220" },
  colleyvilleRow: { label: "City of Colleyville: Public Right-of-Way", url: "https://www.colleyville.com/367/Public-Right-of-Way" },
  colleyvilleRowTutorial: { label: "City of Colleyville tutorial for contractors working in the right-of-way (PDF)", url: "https://www.colleyville.com/DocumentCenter/View/673/Tutorial-for-Contractors-Working-in-the-Right-of-Way-PDF" },
  colleyvilleDwelling: { label: "City of Colleyville New Dwelling Guidelines 2025 (PDF)", url: "https://www.colleyville.com/DocumentCenter/View/242/New-Dwelling-Guidelines-2025-PDF" },
  colleyvilleForestry: { label: "City of Colleyville Urban Forestry Review Packet (PDF)", url: "https://www.colleyville.com/DocumentCenter/View/418/Urban-Forestry-Review-Packet-PDF" },
  colleyvilleDemolition: { label: "City of Colleyville Demolition Guidelines 2025 (PDF)", url: "https://www.colleyville.com/DocumentCenter/View/230/Demolition-Guidelines-2025-PDF" },
  colleyvilleFees: { label: "City of Colleyville permit fees (PDF)", url: "https://www.colleyville.com/DocumentCenter/View/146/Permit-Fees-PDF" },
  tshaUniversityPark: { label: "Handbook of Texas: University Park, TX", url: "https://www.tshaonline.org/handbook/entries/university-park-tx" },
  censusUniversityPark: { label: "U.S. Census Bureau QuickFacts: University Park city, Texas", url: "https://www.census.gov/quickfacts/fact/table/universityparkcitytexas/POP010220" },
  upJobSite: { label: "City of University Park: Job Site Rules", url: "https://www.uptexas.org/172/Job-Site-Rules" },
  upBuildingPermits: { label: "City of University Park: Building Permits", url: "https://www.uptexas.org/164/Building-Permits" },
  upDemolition: { label: "City of University Park Demolition Requirements (PDF)", url: "https://www.uptexas.org/DocumentCenter/View/120/Demolition-Requirements-PDF" },
  upRowCode: { label: "University Park Code Sec. 3.14.081 to 3.14.089, right-of-way construction", url: "https://ecode360.com/40047105" },
  upRowPermit: { label: "City of University Park ROW permit application, 2025 (PDF)", url: "https://www.uptexas.org/DocumentCenter/View/2854/UP-ROW-Permit-Application-2025" },
  upCallBeforeYouDig: { label: "City of University Park: Call Before You Dig", url: "https://www.uptexas.org/214/Call-Before-You-Dig" },
  tshaBenbrook: { label: "Handbook of Texas: Benbrook, TX", url: "https://www.tshaonline.org/handbook/entries/benbrook-tx" },
  censusBenbrook: { label: "U.S. Census Bureau QuickFacts: Benbrook city, Texas", url: "https://www.census.gov/quickfacts/fact/table/benbrookcitytexas/POP010220" },
  benbrookHours: { label: "City of Benbrook: Construction Hours", url: "https://www.benbrook-tx.gov/783/Construction-Hours" },
  benbrookRowPermit: { label: "City of Benbrook ROW excavation permit application (PDF)", url: "https://www.benbrook-tx.gov/DocumentCenter/View/5995/ROW-PERMIT-Application-082017" },
  benbrookDesignStandards: { label: "City of Benbrook Design Standards and Criteria (PDF)", url: "https://www.benbrook-tx.gov/DocumentCenter/View/14/Design_Standards_and_Criteria" },
  benbrookIswm: { label: "City of Benbrook iSWM Criteria Manual, Oct. 2026 (PDF)", url: "https://www.benbrook-tx.gov/DocumentCenter/View/10491/iSWM-Criteria-Manual" },
  benbrookPlanReview: { label: "City of Benbrook: Engineering Plan Review, private projects", url: "https://www.benbrook-tx.gov/756/Engineering-Plan-Review---Private-Projec" },
  tshaForney: { label: "Handbook of Texas: Forney, TX", url: "https://www.tshaonline.org/handbook/entries/forney-tx" },
  censusForney: { label: "U.S. Census Bureau QuickFacts: Forney city, Texas", url: "https://www.census.gov/quickfacts/fact/table/forneycitytexas/POP010220" },
  forneyInspections: { label: "City of Forney: Construction Inspections (hours of construction)", url: "https://www.forneytx.gov/920/Construction-Inspections" },
  forneyRowPermit: { label: "City of Forney Right-of-Way/Easement Use and/or Excavation Permit (PDF)", url: "https://www.forneytx.gov/DocumentCenter/View/106/Right-of-Way-Permit-PDF" },
  forneyEncroachment: { label: "City of Forney Code secs. 3.08.131–3.08.135, Administrative Permitting Process (Ord. 24-21)", url: "https://ecode360.com/44842109" },
  forneyEds: { label: "City of Forney Engineering Design Manual, Oct. 2015 update (PDF)", url: "https://www.forneytx.gov/DocumentCenter/View/105/Engineering-Design-Standards-2015-PDF" },
  tshaCorinth: { label: "Handbook of Texas: Corinth, TX (Denton County)", url: "https://www.tshaonline.org/handbook/entries/corinth-tx-denton-county" },
  censusCorinth: { label: "U.S. Census Bureau QuickFacts: Corinth city, Texas", url: "https://www.census.gov/quickfacts/fact/table/corinthcitytexas/POP010220" },
  corinthRowPermitting: { label: "City of Corinth: Right of Way Permitting", url: "https://www.corinthtx.gov/3044/Right-of-Way-Permitting" },
  corinthRowManual: { label: "City of Corinth Public Right of Way Permitting and Construction Manual (PDF)", url: "https://www.corinthtx.gov/DocumentCenter/View/830/Public-Right-Of-Way-Permitting-and-Construction-Manual" },
  corinthRowApplication: { label: "City of Corinth Right of Way/Utility Work Permit Application (PDF)", url: "https://www.corinthtx.gov/DocumentCenter/View/828/Right-of-Way-Application" },
  tshaMurphy: { label: "Handbook of Texas: Murphy, TX (Collin County)", url: "https://www.tshaonline.org/handbook/entries/murphy-tx-collin-county" },
  censusMurphy: { label: "U.S. Census Bureau QuickFacts: Murphy city, Texas", url: "https://www.census.gov/quickfacts/fact/table/murphycitytexas/POP010220" },
  murphyRowCode: { label: "City of Murphy Code secs. 16.04.091–16.04.095, Cuts or Excavations in Right-of-Way or Easement", url: "https://ecode360.com/39764855" },
  murphyRowPermit: { label: "City of Murphy Right of Way/Easement Permit and Guidelines (PDF)", url: "https://www.murphytx.org/DocumentCenter/View/30/Right-of-WayEasement-Permit-Application" },
  murphyNoise: { label: "City of Murphy Code Art. 14.04, Noise", url: "https://ecode360.com/39764400" },
  murphyCivilChecklist: { label: "City of Murphy Civil Construction Plan Checklist (PDF)", url: "https://www.murphytx.org/DocumentCenter/View/10500/Checklist---Civil-Construction-Plan" },
  murphyStandards: { label: "City of Murphy Standards and Specifications", url: "https://www.murphytx.org/1984/Standards-and-Specifications" },
  tshaEnnis: { label: "Handbook of Texas: Ennis, TX", url: "https://www.tshaonline.org/handbook/entries/ennis-tx" },
  censusEnnis: { label: "U.S. Census Bureau QuickFacts: Ennis city, Texas", url: "https://www.census.gov/quickfacts/fact/table/enniscitytexas/POP010220" },
  ennisDesignStandards: { label: "City of Ennis Infrastructure Design Standards, adopted Oct. 15, 2024 (PDF)", url: "https://www.ennistx.gov/media/Departments/PublicWorks/Documents/20241015%20Ennis%20Infrastructure%20Design%20Standards.pdf" },
  ennisRowPermit: { label: "City of Ennis Application for Right-of-Way Construction Permit (PDF)", url: "https://www.ennistx.gov/media/Departments/PublicWorks/Documents/Right%20of%20Way%20Permit%20Application.pdf" },
  tshaSeagoville: { label: "Handbook of Texas: Seagoville, TX", url: "https://www.tshaonline.org/handbook/entries/seagoville-tx" },
  censusSeagoville: { label: "U.S. Census Bureau QuickFacts: Seagoville city, Texas", url: "https://www.census.gov/quickfacts/fact/table/seagovillecitytexas/POP010220" },
  seagovilleRowManagement: { label: "City of Seagoville Code Art. 21.13, Div. 2, Right-of-Way Management (hours, permits)", url: "https://ecode360.com/39827988" },
  seagovilleRowTechnical: { label: "City of Seagoville Code Art. 21.13, Div. 3, Technical Specifications (closures, cuts, backfill)", url: "https://ecode360.com/39828146" },
  tshaSaginaw: { label: "Handbook of Texas: Saginaw, TX", url: "https://www.tshaonline.org/handbook/entries/saginaw-tx" },
  saginawRowOrdinance: { label: "City of Saginaw Ordinance 2026-31, Code ch. 10, art. XII, Construction Within Public Rights-of-Way (Sept. 15, 2026, PDF)", url: "https://cms2.revize.com/revize/saginawtx/Ordinance%202026-31.pdf" },
  saginawRowPermit: { label: "City of Saginaw Public Works: Right-of-Way or Public Easement Permit Application and Permit Guidance (PDF)", url: "https://cms2.revize.com/revize/saginawtx/Document%20Center/Department/Public%20Works/ROW%20Permit.pdf" },
  tshaTerrell: { label: "Handbook of Texas: Terrell, TX", url: "https://www.tshaonline.org/handbook/entries/terrell-tx" },
  terrellTcss: { label: "City of Terrell Construction Standards and Specifications (TCSS), Dec. 2022 (PDF)", url: "https://www.cityofterrell.org/DocumentCenter/View/2951" },
  terrellRowPermit: { label: "City of Terrell Right-of-Way / Easement Use and/or Excavation Permit (PDF)", url: "https://www.cityofterrell.org/DocumentCenter/View/5011" },
  tshaAnna: { label: "Handbook of Texas: Anna, TX", url: "https://www.tshaonline.org/handbook/entries/anna-tx" },
  annaLineLocates: { label: "City of Anna Public Works: Line Locates", url: "https://www.annatexas.gov/1371" },
  annaRowPermit: { label: "City of Anna Right-of-Way Construction Permit, rev. Oct. 2025 (PDF)", url: "https://www.annatexas.gov/DocumentCenter/View/10518/City-of-Anna-Rights-of-Way-Permit" },
  annaRowCode: { label: "City of Anna Code Art. 10.03, Public Right-of-Way Management", url: "https://ecode360.com/39176320" },
  tshaHighlandVillage: { label: "Handbook of Texas: Highland Village, TX", url: "https://www.tshaonline.org/handbook/entries/highland-village-tx" },
  highlandVillageConstructionSites: { label: "City of Highland Village Code Enforcement: Construction Sites", url: "https://www.highlandvillage.org/179/Construction-Sites" },
  highlandVillageSiteCode: { label: "City of Highland Village Code ch. 14, Div. 2, Construction Sites", url: "https://ecode360.com/38958768" },
  highlandVillageExcavationCode: { label: "City of Highland Village Code ch. 14, Div. 3, Excavations", url: "https://ecode360.com/38958868" },
  highlandVillageBarricadeCode: { label: "City of Highland Village Code ch. 14, Div. 4, Barricades for Work in Right-of-Way", url: "https://ecode360.com/38958895" },
  tshaRedOak: { label: "Handbook of Texas: Red Oak, TX", url: "https://www.tshaonline.org/handbook/entries/red-oak-tx" },
  redOakRowCode: { label: "City of Red Oak Code ch. 13, Art. 13.06, Div. 1, Generally (right-of-way work)", url: "https://ecode360.com/39818604" },
  redOakExcavationPermit: { label: "City of Red Oak Code ch. 13, Art. 13.06, Div. 3, Excavation Permit", url: "https://ecode360.com/39818751" },
  redOakRowInstructions: { label: "City of Red Oak Public Works: Utility and Right-of-Way Contractor Registration and ROW Permit Instructions (PDF)", url: "https://www.redoaktx.org/DocumentCenter/View/5470/ROW-Instructions" },
  tshaForestHill: { label: "Handbook of Texas: Forest Hill, TX", url: "https://www.tshaonline.org/handbook/entries/forest-hill-tx-tarrant-county" },
  forestHillExcavationCode: { label: "City of Forest Hill Code ch. 10, art. 10.04, Streets and Sidewalks", url: "https://ecode360.com/40589538" },
  forestHillRowPermit: { label: "City of Forest Hill Right-of-Way Use Permit Application (Ordinance #200120, PDF)", url: "https://www.foresthilltx.org/DocumentCenter/View/257" },
  forestHillGradingPermit: { label: "City of Forest Hill Grading/Cement/Asphalt/Construction Permit Application (PDF)", url: "https://www.foresthilltx.org/DocumentCenter/View/208" },
  forestHillNoiseCode: { label: "City of Forest Hill Code ch. 8, art. 8.03, Noise (Ord. 2025-24)", url: "https://ecode360.com/40589085" },
  tshaMelissa: { label: "Handbook of Texas: Melissa, TX", url: "https://www.tshaonline.org/handbook/entries/melissa-tx" },
  melissaDesignManual: { label: "City of Melissa Engineering Design Manual (PDF)", url: "https://www.cityofmelissa.com/DocumentCenter/View/2969" },
  melissaUtilityRequest: { label: "City of Melissa Utility Installation Request (PDF)", url: "https://www.cityofmelissa.com/DocumentCenter/View/148" },
  melissaSidewalkPermit: { label: "City of Melissa Permit to Construct Access Sidewalk, Driveway and Culvert (PDF)", url: "https://www.cityofmelissa.com/DocumentCenter/View/155" },
  tshaRoyseCity: { label: "Handbook of Texas: Royse City, TX", url: "https://www.tshaonline.org/handbook/entries/royse-city-tx" },
  royseCityLocates: { label: "City of Royse City Public Works: ROW Permits and Line Locates", url: "https://www.roysecity.com/416/ROW-Permits-and-Line-Locates" },
  royseCityRowPermit: { label: "City of Royse City ROW Permit Application (PDF)", url: "https://www.roysecity.com/DocumentCenter/View/1808/ROW-Permit" },
  royseCityMiscStandards: { label: "City of Royse City Standards of Design, Section 7, Miscellaneous Requirements (PDF)", url: "https://www.roysecity.com/DocumentCenter/View/201" },
  tshaFairview: { label: "Handbook of Texas: Fairview, TX", url: "https://www.tshaonline.org/handbook/entries/fairview-tx-collin-county" },
  fairviewRowCode: { label: "Town of Fairview Code ch. 15, Public Right-Of-Way Management", url: "https://ecode360.com/40834704" },
  tshaRoanoke: { label: "Handbook of Texas: Roanoke, TX", url: "https://www.tshaonline.org/handbook/entries/roanoke-tx" },
  roanokeConstructionRequirements: { label: "City of Roanoke Construction Standards, II. Construction Requirements (PDF)", url: "https://www.roanoketexas.gov/DocumentCenter/View/6916" },
  roanokeGeneralStandards: { label: "City of Roanoke Construction Standards, Part A General Standards (PDF)", url: "https://www.roanoketexas.gov/DocumentCenter/View/6914" },
} satisfies Record<string, SourceLink>;

// Guide links render only once the guide is published in resources.ts.
const compactGuide: CityGuideLink = {
  slug: "skid-steer-vs-mini-excavator",
  reason: "Compare the two most common compact machines before you book.",
};
const excavatorSizeGuide: CityGuideLink = {
  slug: "what-size-excavator-do-i-need",
  reason: "Match dig depth, reach and machine size to your site.",
};
const boomLiftGuide: CityGuideLink = {
  slug: "how-to-choose-a-boom-lift",
  reason: "Compare boom and scissor lift types, working height, reach and ground conditions.",
};
const sitePrepGuide: CityGuideLink = {
  slug: "site-preparation-equipment",
  reason: "Plan clearing, grading, compaction and trenching equipment in the right order.",
};
const rentalChecklistGuideLink: CityGuideLink = {
  slug: "equipment-rental-checklist",
  reason: "Confirm access, locates, operators and delivery details before the machine arrives.",
};
const shortVsLongGuideLink: CityGuideLink = {
  slug: "short-term-vs-long-term-rentals",
  reason: "Plan daily, weekly or monthly rental length around schedule and utilization.",
};
const utilityLocatesGuideLink: CityGuideLink = {
  slug: "utility-locates-before-digging",
  reason: "Line up Texas811 notice, City water and sewer locates and permits before the first dig.",
};
const generatorGuideLink: CityGuideLink = {
  slug: "jobsite-generator-sizing",
  reason: "Size temporary power by rated output and runtime, and set it up to OSHA rules.",
};
const trenchSafetyGuideLink: CityGuideLink = {
  slug: "trench-safety-basics",
  reason: "Know when trenches need sloping, shoring or a trench box before crews go in.",
};
const telehandlerForkliftGuideLink: CityGuideLink = {
  slug: "telehandler-vs-forklift",
  reason: "Compare reach, ground conditions and operator rules for material handling.",
};


const scissorLiftGuideLink: CityGuideLink = {
  slug: "how-to-choose-a-scissor-lift",
  reason: "Indoor vs outdoor height, capacity and OSHA scaffold rules for scissor rentals.",
};

const compactionGuideLink: CityGuideLink = {
  slug: "choosing-compaction-equipment",
  reason: "Rammer, plate or roller selection for trenches, pads and clay soils.",
};


export const arlington: CityEntry = {
  name: "Arlington",
  slug: "arlington",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Arlington sits in Tarrant County between Dallas and Fort Worth, home to UT Arlington and a busy entertainment district.",
  metaDescription:
    "Construction equipment rentals in Arlington, TX: boom lifts, telehandlers, scissor lifts and generators for commercial and infill work, plus local site rules.",
  localIntro: [
    "Arlington sits in Tarrant County between Dallas and Fort Worth, and a lot of its construction is commercial work, tenant finish-outs and infill on sites that already have neighbors, traffic and finished surfaces around them. That puts lifts, telehandlers and jobsite power near the top of most rental lists here.",
    "Use this page to match equipment to Arlington work, then confirm availability, delivery and terms directly with providers that serve your site.",
  ],
  useCaseContext: [
    "Much of the work happens around buildings that are already open: retail centers, offices, campus buildings and the venues of the Entertainment District, which the City generally describes as the area bounded by Lamar Boulevard, Cooper Street, Abram Street and State Highway 360. Facade, canopy, roofline and interior work at height calls for boom lifts and scissor lifts, and telehandlers place materials on upper floors and roofs when there's no crane on site.",
    "Infill sites bring their own limits. Staging space is often a strip of parking lot, deliveries compete with customers and event traffic, and the street out front may be a city thoroughfare where lanes can't be closed at rush hour. A machine that fits the gate, rides on non-marking tires and arrives at the right time matters as much as its lift height.",
    "Weather shapes the schedule too. The National Weather Service office in Fort Worth notes that Metroplex daytime highs in July and August are consistently in the 90s and often reach 100 degrees, and that thunderstorms and severe weather peak in spring. Generators and lighting let crews shift work into cooler hours, and lift work needs a plan for wind and storms.",
  ],
  featuredEquipment: [
    { slug: "boom-lift-rental", reason: "Facade, canopy and roofline work on occupied commercial buildings, where the platform has to reach up and over landscaping, entries or a lower roof. Articulating booms suit tight setups; telescopic booms give more straight-line reach." },
    { slug: "scissor-lift-rental", reason: "Interior finish-outs, ceilings and exterior walls with level ground in front of them. Electric slab scissors with non-marking tires suit finished floors in retail and office space." },
    { slug: "telehandler-rental", reason: "Lifting pallets of block, roofing and framing materials to upper floors or roofs. Check the load chart at the reach you actually need, not just the maximum lift height." },
    { slug: "generator-rental", reason: "Power before permanent service is live, for tools on far corners of a lot, and for lights when hot-weather schedules push work into early mornings or evenings." },
    { slug: "skid-steer-rental", reason: "Clearing, grading pads, moving spoil and carrying pallets on forks on infill lots where a larger loader won't fit between curbs and buildings." },
    { slug: "mini-excavator-rental", reason: "Utility tie-ins, footings and short trench runs on developed sites, where City lines, irrigation and private service lines all have to be located before anyone digs." },
  ],
  siteConsiderations: [
    {
      title: "Two locate requests, not one",
      text: "Texas law requires excavators to notify a one-call center at least 48 hours before digging, not counting weekends and holidays. For right-of-way work, Arlington's manual also requires a separate City locate request, made through the Ask Arlington app or the City website at least two working days ahead, for City water and sewer lines, streetlights, signals, communication lines and median irrigation.",
      sources: [sources.utilitiesCode251, sources.arlingtonRowManual],
    },
    {
      title: "Private lines aren't marked",
      text: "The same manual notes that private water and sanitary sewer services and stormwater pipes aren't identified through Texas 811 or the City locate process. On redevelopment sites, allow time to find them with plans, potholing or vacuum excavation before a mini excavator or trencher goes in.",
      sources: [sources.arlingtonRowManual],
    },
    {
      title: "Right-of-way hours and rush-hour limits",
      text: "Work in Arlington's public right-of-way runs Monday through Friday, 7 a.m. to 5 p.m., unless the City approves other hours in writing. On streets in the Thoroughfare Development Plan, work can't interfere with traffic from 7 to 9 a.m. or 4 to 6 p.m. on weekdays, so plan any delivery that needs a lane around those windows.",
      sources: [sources.arlingtonRowManual],
    },
    {
      title: "Event days in the Entertainment District",
      text: "For right-of-way work in the Entertainment District, the City requires work to stop at least four hours before a special event at venues such as AT&T Stadium and Globe Life Field, and bars subsurface work on the working day before one. Open excavations must be backfilled the day before an event, and equipment can't be left on site overnight without approval.",
      sources: [sources.arlingtonRowManual],
    },
    {
      title: "Plan for heat and spring storms",
      text: "Summer highs in the Metroplex are consistently in the 90s and often reach 100 degrees, and severe weather peaks in spring, according to the National Weather Service in Fort Worth. Ask providers about cab air conditioning, check the lift's rated wind limits in the operator's manual, and keep a weather call in the daily plan.",
      sources: [sources.nwsDfwClimate],
    },
    {
      title: "Boom lift rules on site",
      text: "OSHA requires boom lift controls to be tested each day before use and allows only authorized persons to operate the lift. Workers in the basket must wear a body belt or harness with a lanyard attached to the boom or basket, never tied off to a nearby pole or structure.",
      sources: [sources.oshaAerialLifts],
    },
  ],
  faqs: [
    { question: "Do I need a City locate as well as Texas 811 in Arlington?", answer: "For work in the public right-of-way, yes. Arlington's right-of-way manual requires a Texas 811 request plus a separate City locate for City water, sewer, streetlight, signal, communication and irrigation lines, made through the Ask Arlington app or the City website at least two working days ahead. Private service lines aren't marked by either process." },
    { question: "Can I work in the Entertainment District on event days?", answer: "Right-of-way work there has to stop at least four hours before a special event, and subsurface work isn't allowed on the working day before one. Check the event schedules for AT&T Stadium, Globe Life Field and the other venues before you book deliveries and pickups." },
    { question: "What lift should I rent for storefront and facade work?", answer: "If the lift can sit on level pavement directly below the work, a scissor lift is often simplest. If you need to reach over landscaping, a canopy or a lower roof, an articulating boom lift is the usual choice. Give the provider your working height, the outreach you need and the surface the lift will sit on." },
    { question: "When should I schedule equipment deliveries in Arlington?", answer: "If a delivery needs a lane on a city thoroughfare, avoid the weekday 7 to 9 a.m. and 4 to 6 p.m. windows when right-of-way work can't interfere with traffic, and avoid event days near the Entertainment District. Confirm the delivery window and the unloading spot with the provider." },
  ],
  nearbyCities: ["irving", "grand-prairie", "mansfield", "euless", "north-richland-hills", "forest-hill", "dallas", "fort-worth"],
  heroImage: {
    src: "/images/locations/arlington-tx-construction-equipment-rental.webp",
    alt: "Telehandler placing a pallet beside a steel-frame commercial building on a clay pad in Arlington, Texas",
  },
  guides: [excavatorSizeGuide, compactGuide, boomLiftGuide, rentalChecklistGuideLink, utilityLocatesGuideLink, generatorGuideLink],
};

export const irving: CityEntry = {
  name: "Irving",
  slug: "irving",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Irving sits at the center of the Dallas–Fort Worth Metroplex, bordering DFW Airport and home to the Las Colinas Urban Center.",
  metaDescription:
    "Construction equipment rentals in Irving, TX: forklifts, telehandlers and scissor lifts for Las Colinas offices and warehouse work near DFW Airport.",
  localIntro: [
    "Irving sits at the center of the Dallas–Fort Worth Metroplex. The City's comprehensive plan notes that it borders DFW Airport and neighboring cities, with little or no room left to expand its boundaries, so much of the work here happens inside and around existing offices in the Las Colinas Urban Center and warehouse and light industrial buildings along major corridors.",
    "That mix makes material handling and work-at-height equipment the core of many Irving rentals. Use this page to match equipment to the job, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "The Imagine Irving comprehensive plan includes a Manufacturing/Warehouse land use category for light manufacturing, warehousing and storage inside buildings, and envisions office, light industrial and logistics uses along major thoroughfares and State Highway 161. Racking installs, dock work, interior fit-outs and tenant turnovers in these buildings lean on forklifts, scissor lifts and telehandlers more than on earthmoving equipment.",
    "In Las Colinas and other office areas, the work tends to be finish-outs, facade and window work, and site improvements around occupied buildings and parking areas. Slab scissor lifts with non-marking tires, compact booms and careful delivery timing matter here, because deliveries often share drives and loading areas with tenants.",
    "Two features of Irving's geography also show up on jobsites. DFW Airport borders the city, so tall temporary equipment can trigger federal airspace notice. And the comprehensive plan notes that Irving's channels drain to the Elm Fork of the Trinity River, with flood control districts maintaining levees along Grapevine Creek, the Elm Fork, Bear Creek and Hackberry Creek, so ask early if your site sits near a levee or floodplain.",
    "Weather matters on open yards and building exteriors. The National Weather Service office in Fort Worth notes that thunderstorms and severe weather peak in spring, and that large hail, damaging winds and flooding occur in the region nearly every year. Check each lift's rated wind limit, plan where machines will be parked overnight, and expect gravel and dirt yards to soften after heavy rain.",
  ],
  featuredEquipment: [
    { slug: "forklift-rental", reason: "Unloading trailers, staging racking and moving palletized materials inside warehouse and light industrial buildings. Tell the provider if you need a warehouse forklift for a slab floor or a rough-terrain model for a gravel or dirt yard." },
    { slug: "scissor-lift-rental", reason: "Racking installs, ceiling and sprinkler work, lighting and interior finish-outs. Electric slab scissors fit through doors and aisles without marking floors; rough-terrain scissors suit exterior walls and unpaved areas." },
    { slug: "telehandler-rental", reason: "Placing materials on roofs and upper floors, setting loads over obstacles and handling pallets on uneven yard surfaces where a standard forklift can't travel." },
    { slug: "boom-lift-rental", reason: "Facade, glazing and exterior maintenance on office buildings, and high exterior walls on warehouses. Check working height, outreach and whether the boom can reach from the drive or lot you have." },
    { slug: "skid-steer-rental", reason: "Yard cleanup, grading around new docks and drives, and moving material with buckets, forks or a broom where space is tight between buildings and parked trailers." },
    { slug: "compactor-rental", reason: "Compacting subgrade and base under new paving, dock aprons and utility trenches. Plate compactors cover small patches; rollers make sense for larger yard and parking areas." },
  ],
  siteConsiderations: [
    {
      title: "Tall equipment near DFW Airport",
      text: "Federal rules require FAA notice for construction more than 200 feet above ground, or construction that exceeds an imaginary surface sloping 100 to 1 out to 20,000 feet from the nearest runway at airports like DFW. The FAA's notice form covers temporary structures such as cranes and must be filed at least 45 days before work starts.",
      sources: [sources.faaPart77, sources.faaForm7460],
    },
    {
      title: "Airport property has its own authority",
      text: "Irving's comprehensive plan notes that DFW International Airport exercises its own land use regulations and authority. For work on airport property, confirm requirements with the airport rather than assuming City rules cover it.",
      sources: [sources.irvingPlan],
    },
    {
      title: "Construction hours near homes",
      text: "Irving's noise ordinance limits building construction, demolition, alteration and repair in or next to a residential district, and street excavation there, to 6 a.m. to 9 p.m. on weekdays and 7 a.m. to 8 p.m. on weekends, unless it's an emergency or the City issues an after-hours permit.",
      sources: [sources.irvingNoise],
    },
    {
      title: "Delivery windows next to neighborhoods",
      text: "The same ordinance restricts noise from loading or unloading materials and equipment at a business next to a residential area from 9 p.m. to 7 a.m. on weekdays and 9 p.m. to 9 a.m. on weekends. Schedule drop-offs and pickups at warehouses near homes inside those limits.",
      sources: [sources.irvingNoise],
    },
    {
      title: "Right-of-way and street cuts",
      text: "Construction in Irving's right-of-way requires a permit, and City code states that it's the City's policy not to cut streets or sidewalks; a cut needs prior approval. The City's permit application also asks contractors to contact the Traffic Department 48 hours before working within 500 feet of a signalized intersection.",
      sources: [sources.irvingRowCode, sources.irvingRowPermit],
    },
    {
      title: "Forklift operator training",
      text: "OSHA's construction standard applies the same powered industrial truck operator training rules as general industry, so forklift operators need training and an evaluation before they run the truck. Ask the provider to send the operator's manual and capacity information with the machine.",
      sources: [sources.oshaMaterialHandling],
    },
  ],
  faqs: [
    { question: "Do I need FAA approval to use a boom lift or crane near DFW Airport?", answer: "It depends on height and distance. FAA rules require notice for construction more than 200 feet above ground, or construction that penetrates a 100:1 surface extending 20,000 feet from the nearest runway at airports like DFW, and temporary structures such as cranes count. The FAA's online notice criteria tool shows if you need to file; if you do, file at least 45 days before work starts." },
    { question: "Which forklift do I need for an Irving warehouse job?", answer: "Indoors on a finished slab, a standard warehouse forklift is usually right. For gravel yards, unpaved lots or uneven ground, ask about a rough-terrain forklift or a telehandler. Share load weights, lift heights, aisle widths and door clearances with the provider." },
    { question: "Do I need to call 811 for yard and dock work in Irving?", answer: "Yes, if you'll dig, trench or set anything below grade. Texas law requires notice to a one-call center no later than 48 hours before excavation, not counting weekends and holidays, and no earlier than 14 days before. Texas811 takes requests by phone at 811 or online." },
    { question: "Can I get a lift into a finished office or retail space?", answer: "Usually, with the right machine. Ask for an electric slab scissor or compact boom with non-marking tires, check door widths, ramp or elevator limits and floor load ratings, and plan delivery around tenant hours." },
  ],
  nearbyCities: ["arlington", "grand-prairie", "carrollton", "euless", "grapevine", "coppell", "farmers-branch", "university-park", "fort-worth", "dallas"],
  heroImage: {
    src: "/images/locations/irving-tx-construction-equipment-rental.webp",
    alt: "Telehandler and forklift moving pallets in the gravel yard of a new tilt-wall warehouse in Irving, Texas",
  },
  guides: [compactGuide, excavatorSizeGuide, boomLiftGuide, shortVsLongGuideLink, telehandlerForkliftGuideLink],
};

export const plano: CityEntry = {
  name: "Plano",
  slug: "plano",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Plano is a mature suburb north of Dallas with only about 6% of its land still available for development, so most work is redevelopment.",
  metaDescription:
    "Construction equipment rentals in Plano, TX: mini excavators, compact track loaders and compactors for redevelopment on tight lots, plus local site rules.",
  localIntro: [
    "Plano is a mature suburb north of Dallas, and the City's comprehensive plan says only about 6% of its land is still available for development. Much of the construction here is redevelopment and reinvestment: rebuilding on existing lots, refreshing older commercial sites and adding to established neighborhoods.",
    "Those jobs usually come with tight access, finished surfaces and neighbors on every side, so compact equipment does most of the work. Use this page to match machines to Plano projects, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "Plano Tomorrow, the City's comprehensive plan, aims to conserve established neighborhoods while encouraging reinvestment in underperforming commercial sites and redevelopment along regional transportation corridors. In practice that means teardowns and rebuilds, utility upgrades, new flatwork and additions on lots already hemmed in by streets, alleys, fences and mature trees.",
    "On those sites, a mini excavator, a compact track loader or skid steer, and a plate compactor or small roller can handle the digging, grading and backfill that a larger fleet would do on open ground. If the lot is reached from an alley, measure the alley width, gate openings and any overhead lines before you pick a machine.",
    "The ground matters too. USDA describes the Blackland Prairie as extending from north of Dallas south to San Antonio. Its signature soil, Houston Black clay, shrinks and cracks when dry, swells when wet and takes in water very slowly once it's moist, and USDA notes that its shrink-swell potential commonly limits building sites in metro areas. Look up your parcel in the USDA Web Soil Survey and plan for ground that turns sticky after rain.",
    "Timing helps on clay. The National Weather Service office in Fort Worth notes that spring and fall are the wettest seasons in the Metroplex, which is when small sites are most likely to turn to mud. Schedule grading and compaction around the forecast, and ask providers whether rubber-tracked machines and ground protection mats are available for the lawns, drives and alleys you need to cross.",
  ],
  featuredEquipment: [
    { slug: "mini-excavator-rental", reason: "Teardowns, footings, utility tie-ins and pool or drainage work on lots where a full-size excavator won't fit between the house, fence and trees. Rubber tracks are easier on drives and curbs." },
    { slug: "skid-steer-rental", reason: "Grading, spreading base and moving material on small lots. A compact track loader spreads its weight better than a wheeled skid steer on soft or wet clay." },
    { slug: "compactor-rental", reason: "Compacting backfill around foundations and utilities and base under new flatwork. Plate compactors and rammers suit trenches and tight corners; small rollers cover drives and pads." },
    { slug: "trencher-rental", reason: "Irrigation, electrical and drain lines across a yard, where a walk-behind trencher cuts a narrow, consistent trench with less spoil and turf damage than a bucket." },
    { slug: "concrete-equipment-rental", reason: "Driveway, patio and sidewalk replacement on redevelopment and remodel projects: mixers, saws and power trowels for flatwork." },
    { slug: "excavator-rental", reason: "Commercial demolition and deeper cuts on larger redevelopment sites with room to stage the machine and load trucks." },
  ],
  siteConsiderations: [
    {
      title: "Lane closures run 9 a.m. to 4 p.m.",
      text: "Plano's traffic control notes allow lane closures only from 9 a.m. to 4 p.m.; anything outside that window needs separate approval. Contractors working under a permit must contact Public Works at least 48 hours before a lane closure, and the Traffic Management Center 48 hours ahead when working within 200 feet of a signalized intersection.",
      sources: [sources.planoTcp],
    },
    {
      title: "When a traffic control plan is required",
      text: "For work in City right-of-way along a roadway 26 feet or wider, a traffic control plan must accompany the permit application if the work is within 12 inches of a sidewalk, 2 feet of a road posted 40 mph or less, 6 feet of a faster road, or detours traffic. Staff aim to review plans within 7 working days, and each revision can add another 7.",
      sources: [sources.planoTcp],
    },
    {
      title: "Digging next to traffic",
      text: "Plano requires vertical panels or barrels for any excavation within 10 feet of open traffic that's more than 2 inches below the road surface, and positive barriers, such as water-filled or concrete barriers, once it's more than 24 inches deep. Plan for that before a mini excavator digs a tie-in at the curb.",
      sources: [sources.planoTcp],
    },
    {
      title: "State highways and tollways",
      text: "For work along US 75, Preston Road, State Highway 121 or SH 190/President George Bush Turnpike, Plano's right-of-way guidelines ask for an approved TxDOT or NTTA permit as well. Plano Engineering says a right-of-way permit response can take up to 10 work days.",
      sources: [sources.planoRow],
    },
    {
      title: "No night work near homes",
      text: "Plano's noise ordinance makes it an offense to conduct construction on private property within 500 feet of a residential area or use between 10:01 p.m. and 6:59 a.m., unless the building official approves it in writing.",
      sources: [sources.planoNoise],
    },
    {
      title: "Call 811 before you dig",
      text: "Texas law requires notice to a one-call center no later than 48 hours before excavation, not counting weekends and holidays, and no earlier than 14 days before. On redevelopment lots, old service lines are common, so compare the marks against any plans you have and dig carefully near them.",
      sources: [sources.utilitiesCode251, sources.texas811],
    },
  ],
  faqs: [
    { question: "What equipment fits a tight Plano lot?", answer: "Start compact: a mini excavator for digging, a compact track loader or skid steer for grading and material, and a plate compactor or small roller for backfill. Measure gates, the alley or driveway and overhead lines, and tell the provider which surfaces need protecting." },
    { question: "Can I close a lane for an equipment delivery in Plano?", answer: "Work in City right-of-way starts with Plano Engineering, which sets the permit requirements for your project. Under the City's traffic control notes, lane closures are limited to 9 a.m. to 4 p.m. and need 48 hours' notice to Public Works." },
    { question: "How does clay soil affect equipment in Plano-area projects?", answer: "Expansive clay like Houston Black is very hard when dry and sticky when wet. Rubber tracks keep traction better than tires on soft ground, ground mats protect drives and lawns, and padfoot rollers are a common choice for compacting clay fill." },
    { question: "Should I rent a mini excavator or a full-size excavator for a teardown?", answer: "For most residential teardowns, utility tie-ins and footing work, a mini excavator fits the lot and leaves less surface damage. A larger excavator makes sense for commercial demolition or deep cuts where there's room to stage it and load trucks. Share the depth, access width and what has to be hauled off." },
  ],
  nearbyCities: ["frisco", "mckinney", "richardson", "carrollton", "allen", "sachse", "murphy", "fairview", "dallas"],
  heroImage: {
    src: "/images/locations/plano-tx-construction-equipment-rental.webp",
    alt: "Mini excavator digging a footing trench beside a compact track loader on an infill lot between homes in Plano, Texas",
  },
  guides: [compactGuide, excavatorSizeGuide],
};

export const frisco: CityEntry = {
  name: "Frisco",
  slug: "frisco",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Frisco sits in western Collin County, extending into Denton County, about 30 miles north of Dallas, with roughly 13% of its land still undeveloped.",
  metaDescription:
    "Construction equipment rentals in Frisco, TX: excavators, wheel loaders, compactors and trenchers for grading and site work on new development, plus local rules.",
  localIntro: [
    "Frisco sits in western Collin County, with part of the city extending into Denton County, about 30 miles north of Dallas. The City's 2040 Comprehensive Plan says roughly 13% of its land is still undeveloped, which keeps a lot of Frisco construction focused on new ground: mass grading, utilities, streets and building pads.",
    "That work runs on larger earthmoving and compaction equipment. Use this page to match machines to Frisco site work, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "According to the comprehensive plan, Frisco's undeveloped land is concentrated around Grand Park, northeast of the Preston Road and Main Street intersection, and in other parts of northern Frisco, where City Council has made activating the north a priority by building roads and infrastructure ahead of development. The plan's available-land map shows about 71% of the city already developed and another 5.5% in the construction phase, so many active sites border finished neighborhoods and busy thoroughfares.",
    "New development follows a familiar sequence: clearing and mass grading, storm drain, water and sewer lines, then street subgrade and paving. Excavators dig and load, wheel loaders move stockpiles and feed trucks, trenchers cut utility and conduit runs, and rollers compact fill and subgrade. Frisco's engineering general notes add a timing wrinkle: earthwork, lime application or other subgrade preparation for streets, alleys and fire lanes can't start until the City authorizes it after utility trench backfill testing, so plan compaction equipment around those tests rather than a fixed date.",
    "Soil and weather drive the schedule. USDA describes the Blackland Prairie, home of the expansive Houston Black clay, as extending from north of Dallas south to San Antonio. Check your parcel in the USDA Web Soil Survey and your geotechnical report before you choose compaction equipment. The National Weather Service office in Fort Worth notes that spring and fall are the wettest seasons in the Metroplex, which is when grading crews lose days to mud, and Frisco's general notes require contractors to keep adjacent streets and driveways free of mud and debris and to control dust.",
    "The plan also looks ahead. As vacant land is used up, it expects a “second wave” of redevelopment on existing sites. Redevelopment and infill sites come with tighter access and finished surfaces nearby, which is where compact machines earn their place alongside the big iron.",
  ],
  featuredEquipment: [
    { slug: "excavator-rental", reason: "Mass excavation, detention ponds, storm drain and deep utility trenches, and loading trucks on open development sites. Size the machine to your deepest cut and the trucks it will load." },
    { slug: "wheel-loader-rental", reason: "Moving stockpiles, loading trucks, spreading base and keeping material flowing on large sites where a skid steer would make too many trips." },
    { slug: "compactor-rental", reason: "Smooth drum and padfoot rollers for fill, subgrade and base under streets and pads, and plate compactors or rammers for trench backfill around utilities." },
    { slug: "trencher-rental", reason: "Long, narrow runs for conduit, irrigation and small utilities across graded lots, cutting a consistent trench faster than a bucket." },
    { slug: "skid-steer-rental", reason: "Fine grading, cleanup, moving pallets and keeping construction entrances and adjacent streets clear of mud and spoil." },
    { slug: "mini-excavator-rental", reason: "Service connections, footings and utility work on individual lots and infill sites where a full-size excavator would be more machine than the job needs." },
  ],
  siteConsiderations: [
    {
      title: "City line locates are separate from 811",
      text: "Texas law requires excavators to notify a one-call center at least 48 hours before digging, not counting weekends and holidays. Frisco's own water, sewer and traffic line locates in City right-of-way and easements aren't part of the 811 process; they're required when digging deeper than 18 inches and need an active ROW, TxDOT or irrigation permit number. The City doesn't locate lines on private property.",
      sources: [sources.utilitiesCode251, sources.friscoLineLocates],
    },
    {
      title: "Right-of-way permits and hours",
      text: "Contractors must register with the City and get a ROW permit before working in Frisco right-of-way or easements; the City asks for 5 business days for review. Under the 2025 ordinance, excavation and boring in the right-of-way run 7 a.m. to 3:30 p.m. weekdays and 8 a.m. to 5 p.m. Saturdays, with no Sunday or holiday work unless the ROW manager approves it in writing.",
      sources: [sources.friscoRow, sources.friscoRowOrdinance],
    },
    {
      title: "Street closures run 9 a.m. to 3:30 p.m.",
      text: "Frisco's engineering general notes require road closures to be requested through the City Traffic Division at least 48 hours ahead, and don't allow closures before 9 a.m. or after 3:30 p.m. on weekdays unless the City approves. The right-of-way ordinance also requires 24 hours' notice to police and fire before any lane closure.",
      sources: [sources.friscoGeneralNotes, sources.friscoRowOrdinance],
    },
    {
      title: "Erosion control before you grade",
      text: "Frisco requires erosion control devices on all projects before construction begins, including wire-reinforced silt fence and construction entrances built on geotextile fabric. At the state level, TCEQ's construction general permit covers sites that disturb one acre or more and discharge stormwater to surface waters, and it requires a stormwater pollution prevention plan before construction starts.",
      sources: [sources.friscoGeneralNotes, sources.tceqConstructionStormwater],
    },
    {
      title: "Trench safety plans",
      text: "For storm drain, water and wastewater work, Frisco's general notes require a trench safety plan before the pre-construction meeting. OSHA requires a protective system for trenches 5 feet deep or more, spoil piles at least 2 feet back from the edge, and an inspection after rain.",
      sources: [sources.friscoGeneralNotes, sources.oshaTrenching],
    },
    {
      title: "Night work near homes",
      text: "Frisco's noise ordinance treats construction equipment operating within 500 feet of a residence or quiet zone, such as a school or hospital, as a noise disturbance per se between 10 p.m. and 7 a.m. On sites bordering finished neighborhoods, plan early starts and long pours with that window in mind.",
      sources: [sources.friscoNoise],
    },
  ],
  faqs: [
    { question: "Do I need a Frisco line locate as well as Texas 811?", answer: "For digging deeper than 18 inches in City right-of-way or easements, yes. Frisco's water, sewer and traffic locates are requested through the City's online form with an active ROW, TxDOT or irrigation permit number, separate from your 811 ticket. On private property, the City doesn't locate lines, so 811 and your own plans are the starting point." },
    { question: "What equipment does a typical Frisco site prep job need?", answer: "On open development sites, a common lineup is an excavator for digging and loading, a wheel loader for stockpiles, a roller for fill and subgrade, and a trencher or mini excavator for utilities. Share the site acreage, cut and fill depths, and the soil report with the provider so machine sizes match the work." },
    { question: "When can I close a lane in Frisco to deliver equipment?", answer: "Frisco's engineering general notes limit road closures to 9 a.m. to 3:30 p.m. on weekdays unless the City approves otherwise, with requests made through the Traffic Division at least 48 hours ahead. Lane closures in the right-of-way also need 24 hours' notice to police and fire." },
    { question: "Does my Frisco grading project need a stormwater permit?", answer: "If the project disturbs one acre or more, or is part of a larger plan of development that will, and its stormwater reaches surface waters, it falls under TCEQ's construction general permit, which requires a stormwater pollution prevention plan before construction. Frisco also requires erosion controls to be in place before any construction begins." },
  ],
  nearbyCities: ["plano", "mckinney", "allen", "lewisville", "denton", "little-elm", "the-colony", "prosper", "dallas"],
  heroImage: {
    src: "/images/locations/frisco-tx-construction-equipment-rental.webp",
    alt: "Excavator loading a dump truck beside a roller and wheel loader on a large graded development site in Frisco, Texas",
  },
  guides: [excavatorSizeGuide, compactGuide, sitePrepGuide, shortVsLongGuideLink, utilityLocatesGuideLink, trenchSafetyGuideLink],
};

export const mckinney: CityEntry = {
  name: "McKinney",
  slug: "mckinney",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "McKinney is the Collin County seat, pairing a largely built-out historic Town Center with new construction on its growing edges.",
  metaDescription:
    "Construction equipment rentals in McKinney, TX: mini excavators, skid steers, excavators and concrete equipment for historic downtown infill and edge-of-city builds.",
  localIntro: [
    "McKinney has been the Collin County seat since 1848, and construction here splits into two very different kinds of jobs. Around the historic downtown square, work means infill and adaptive reuse on tight, established blocks. On the city's edges, it means new subdivisions, streets and commercial sites on open ground.",
    "The right rental depends on which McKinney you're building in. Use this page to match equipment to the job, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "The ONE McKinney 2040 Comprehensive Plan describes the Town Center District as the historic commercial core and its surrounding neighborhoods west of State Highway 5. Because it's the oldest part of McKinney, the plan calls it largely developed, with future investment coming through adaptive reuse of existing buildings and infill on vacant or underutilized parcels. Work there happens beside occupied buildings, on narrow lots and alleys, and inside the City's historic overlay, so mini excavators, skid steers and careful staging fit better than a full-size fleet.",
    "The same plan expects McKinney to keep growing in every direction outward from the Town Center, and it covers the city plus its extraterritorial jurisdiction, roughly 51 square miles of surrounding area, for about 116 square miles in all. That is where the larger work is: grading new neighborhoods, building streets and laying water, sewer and storm lines, with excavators, trenchers and rollers doing most of it.",
    "Ground conditions are part of local history. The City's own history notes that early settlers found the soil fertile but a quagmire when it rained. USDA describes the Blackland Prairie, with its expansive Houston Black clay, as extending from north of Dallas to San Antonio, so check your parcel in the USDA Web Soil Survey. McKinney's commercial permit guide asks contractors to cancel foundation, flatwork and similar inspections when it rains, a reminder to build weather days into any concrete schedule.",
    "Concrete is its own planning item. National Weather Service data shows Metroplex summer highs consistently in the 90s and often reaching 100 degrees, which pushes many pours into early morning. McKinney allows construction from 6 a.m. on weekdays, and the City considers overnight concrete pours case by case.",
  ],
  featuredEquipment: [
    { slug: "mini-excavator-rental", reason: "Footings, utility tie-ins and drainage on downtown infill lots and older neighborhoods, where the machine has to work between existing buildings, fences and trees." },
    { slug: "skid-steer-rental", reason: "Grading, spreading base and moving material on tight sites, plus breakers, augers and forks for demolition cleanup and flatwork prep." },
    { slug: "concrete-equipment-rental", reason: "Mixers, saws and power trowels for foundations, sidewalks and flatwork, from storefront rebuilds downtown to new slabs at the edge of town." },
    { slug: "excavator-rental", reason: "Mass grading, detention, and deep sewer and storm drain work on new subdivisions and commercial sites with room to stage and load trucks." },
    { slug: "compactor-rental", reason: "Plate compactors and rammers for trench backfill in tight spaces, and rollers for subgrade and base on new streets and pads." },
    { slug: "trencher-rental", reason: "Irrigation, conduit and small utility runs across new lots and commercial sites, with a narrow trench and less spoil to manage." },
  ],
  siteConsiderations: [
    {
      title: "Historic overlay approvals",
      text: "In McKinney's Historic Overlay District, new construction, alterations, additions and demolition visible from the public right-of-way need a Certificate of Appropriateness before work starts and before a permit is issued. In the commercial area, paint color changes need one too. Build that review into the schedule before booking equipment for downtown exterior work.",
      sources: [sources.mckinneyCoa],
    },
    {
      title: "Construction hours",
      text: "McKinney's commercial permit guide lists permitted construction hours of 6 a.m. to 9 p.m. Monday through Friday, 8 a.m. to 5 p.m. Saturday and 1 p.m. to 5 p.m. Sunday. Overnight concrete pours may be allowed case by case, and if the pour area is at least 500 feet from residential property, contractors can apply for a noise exception.",
      sources: [sources.mckinneyCommercialGuide],
    },
    {
      title: "Right-of-way hours and peak traffic",
      text: "Permitted work in McKinney's right-of-way runs 7 a.m. to 4 p.m. weekdays unless the Director approves otherwise in writing. Work can't interfere with traffic on major thoroughfares from 6 to 9 a.m. or 4 to 6 p.m., lane closures on those streets are limited to two hours per daylight period, and streets near schools are restricted from 6 to 9 a.m. and 3 to 6 p.m. when school is in session.",
      sources: [sources.mckinneyRowManual],
    },
    {
      title: "811 covers City lines here",
      text: "Texas law requires a one-call notice at least 48 hours before digging, not counting weekends and holidays. The City of McKinney is a member of the One Call system and marks its water, wastewater, drainage and traffic or fiber lines through Texas 811. For right-of-way work, the City's manual also requires notifying adjacent property owners at least 48 hours before requesting locates.",
      sources: [sources.utilitiesCode251, sources.mckinneyRowManual],
    },
    {
      title: "Streets, driveways and trees",
      text: "In the right-of-way, McKinney requires concrete driveways and streets to be bored rather than open cut, and doesn't allow pavement cuts in streets built or resurfaced within the past 36 months. Protected trees near the work get a construction fence 12 inches outside the drip line, with no equipment or materials inside it.",
      sources: [sources.mckinneyRowManual],
    },
    {
      title: "Erosion control, backfill and trenches",
      text: "McKinney requires erosion control measures to be inspected and approved before construction begins. For right-of-way work, backfill goes in lifts no deeper than 8 inches, compacted to at least 95% of Standard Proctor density, and any excavation deeper than 5 feet needs a City-accepted trench safety plan on site, consistent with OSHA's 5-foot protective system rule.",
      sources: [sources.mckinneyCommercialGuide, sources.mckinneyRowManual, sources.oshaTrenching],
    },
  ],
  faqs: [
    { question: "Do I need approval for exterior work in downtown McKinney?", answer: "If the property is in the Historic Overlay District and the work is visible from the street, you generally need a Certificate of Appropriateness before work starts and before a permit is issued. Ordinary in-kind maintenance usually doesn't, but the Historic Preservation Office recommends checking first." },
    { question: "What equipment fits a downtown McKinney infill lot?", answer: "Start compact: a mini excavator for footings and utility connections, a skid steer or compact track loader for grading and material, and a plate compactor for backfill. Measure alley and gate widths, check overhead lines, and plan staging so you don't block neighboring businesses." },
    { question: "Can I pour concrete at night in McKinney?", answer: "Standard construction hours start at 6 a.m. on weekdays. The City considers overnight pours case by case, and a noise exception can be requested when the pour area is at least 500 feet from residential property. Confirm before you schedule a truck and a finishing crew." },
    { question: "Does the City mark its own lines when I call 811 in McKinney?", answer: "Yes. McKinney participates in the One Call system and marks City water, wastewater, drainage and traffic or fiber lines through Texas 811 requests. The City's right-of-way manual notes that the customer's section of a service line typically runs from the water meter or sewer cleanout to the building." },
  ],
  nearbyCities: ["plano", "frisco", "allen", "prosper", "anna", "melissa", "fairview", "dallas"],
  heroImage: {
    src: "/images/locations/mckinney-tx-construction-equipment-rental.webp",
    alt: "Mini excavator trenching beside concrete forms and a skid steer next to historic brick buildings in McKinney, Texas",
  },
  guides: [compactGuide, excavatorSizeGuide, sitePrepGuide, trenchSafetyGuideLink],
};

export const garland: CityEntry = {
  name: "Garland",
  slug: "garland",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Garland is a largely built-out Dallas County suburb reinvesting in aging retail corridors, older neighborhoods and its long-standing industrial base.",
  metaDescription:
    "Construction equipment rentals in Garland, TX: forklifts, scissor lifts, skid steers and mini excavators for renovation and redevelopment work, plus local rules.",
  localIntro: [
    "Garland was one of the first Dallas County suburbs to boom, and its comprehensive plan describes a first-ring suburb where nearly all of the vacant land has already been developed. The City's 2026–2036 strategic plan puts it plainly: Garland is largely built out, so its future comes from reinvesting in aging commercial corridors, older neighborhoods and the land already inside the city.",
    "That makes most Garland construction renovation, conversion and redevelopment rather than new ground. Use this page to match equipment to that work, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "Envision Garland, the City's comprehensive plan, puts general industry at about nine percent of the city's land and calls its industrial base a long-standing strength, with room for existing industries to expand and for vacant industrial buildings to be converted for new users. Expanding or converting an older plant or warehouse is mostly material handling and work at height: forklifts and telehandlers for stock and materials, scissor lifts for ceilings, lighting and sprinklers, and concrete saws when a floor is opened for new utilities.",
    "The strategic plan concentrates reinvestment in designated focus areas, including commercial corridors with redevelopment potential and aging retail centers ready for repositioning. Those sites come with existing parking lots, curbs, islands and open businesses next door, so skid steers and mini excavators that can work between storefronts tend to do more than large earthmovers.",
    "Homes follow the same pattern. The comprehensive plan notes that about 60 percent of Garland's housing was built before 1980, and it supports infill and redevelopment that keeps established neighborhoods stable. Service line replacement, driveways, additions and foundation work on older lots call for compact machines and careful locating.",
    "Ground and water shape the rest. When the plan was written, about 15 percent of the city was undeveloped, much of it floodplain, and the remaining large tracts sat along the State Highway 190 and Interstate 30 corridors. The plan also recalls that settlers along Duck Creek found the black soil ideal for cotton; for a jobsite, check your parcel in the USDA Web Soil Survey and your geotechnical report before planning footings or compaction.",
  ],
  featuredEquipment: [
    { slug: "forklift-rental", reason: "Moving pallets, racking and materials in and around older industrial buildings being expanded or converted for new users. Match mast height to the door openings and tires to the floor and yard." },
    { slug: "scissor-lift-rental", reason: "Ceilings, lighting, sprinklers and HVAC inside older warehouses, plants and retail boxes, where a level slab sits under the work. Electric slab scissors keep exhaust out of occupied buildings." },
    { slug: "telehandler-rental", reason: "Lifting roofing, steel and rooftop equipment onto industrial and retail buildings when there's no crane on site, and moving materials across rough yards." },
    { slug: "skid-steer-rental", reason: "Demolition cleanup, regrading pads and parking areas, and hauling spoil on retail redevelopment sites where a larger loader can't turn between islands and buildings." },
    { slug: "mini-excavator-rental", reason: "Water, sewer and storm connections, footings and drainage on older residential lots and commercial pads, where existing lines have to be found before anyone digs." },
    { slug: "concrete-equipment-rental", reason: "Saws, breakers and finishing tools for cutting slabs for new utilities, replacing flatwork and pouring new floors in converted buildings." },
  ],
  siteConsiderations: [
    {
      title: "Locate, then pothole",
      text: "Texas law requires notice to a one-call center at least 48 hours before excavating, not counting weekends and holidays, and Garland Power & Light, the City's electric utility, asks anyone digging to call 811 at least two days ahead. For right-of-way work, Garland's construction directives make the contractor responsible for locates from all affected utilities and for confirming each line's horizontal and vertical location by potholing or hand digging before excavating or boring.",
      sources: [sources.utilitiesCode251, sources.garlandPowerLight, sources.garlandRowDirectives],
    },
    {
      title: "Storm drains aren't located",
      text: "Garland's utility construction checklist for right-of-way work notes that storm drains aren't located, so they have to be verified from plans and by potholing. On older sites, budget time to find them before a trencher or mini excavator goes in.",
      sources: [sources.garlandRowChecklist],
    },
    {
      title: "Right-of-way permits and pavement",
      text: "Work in Garland's right-of-way starts with contractor registration and a permit, and the City's directives ask for complete applications at least 10 working days ahead. Streets, alleys and sidewalks less than five years old can't be cut without the Director's approval, trenches under paving are backfilled with cement-treated sand or flowable fill, and pavement has to be restored within 14 days.",
      sources: [sources.garlandPermitProcess, sources.garlandRowDirectives, sources.garlandRowChecklist],
    },
    {
      title: "Lane closures and City holidays",
      text: "For right-of-way work, the City's checklist bars lane closures in school zones, limits them to after 8 a.m. and before 4 p.m. on streets other than residential streets, and ends them at noon on Fridays. It also rules out work on City holidays, the weekend of a City holiday and the day before one, except in emergencies.",
      sources: [sources.garlandRowChecklist],
    },
    {
      title: "Working next to homes",
      text: "Garland's building code amendments allow outside work adjacent to an occupied residential subdivision or residential use, including apartments, only from 7 a.m. to 8 p.m., every day of the week. On redevelopment sites beside homes, keep deliveries, generators and early pours inside that window.",
      sources: [sources.garlandWorkingHours],
    },
    {
      title: "Heat and wet seasons",
      text: "The National Weather Service office in Fort Worth notes that Metroplex highs in July and August are consistently in the 90s and often reach 100 degrees, and that spring and fall are the wettest seasons. Plan roof and exterior lift work around heat and storms, and cover open trenches and stockpiles before rain.",
      sources: [sources.nwsDfwClimate],
    },
  ],
  faqs: [
    { question: "Does Garland Power & Light mark its lines when I call 811?", answer: "Garland Power & Light directs anyone digging to call 811 at least two days before starting so buried utility lines can be marked. Texas law requires the one-call notice at least 48 hours before excavating, excluding weekends and holidays. For right-of-way work, Garland also expects you to pothole or hand dig to confirm line locations, and storm drains have to be verified from plans because they aren't located." },
    { question: "Can I cut a street or alley in Garland?", answer: "In the right-of-way, only under a permit and with the City's approval. Garland doesn't allow cuts in streets, alleys or sidewalks less than five years old unless the Director approves, requires cement-treated sand or flowable fill under paving, and expects pavement restored within 14 days." },
    { question: "What hours can I work next to homes in Garland?", answer: "Garland's building code amendments allow outside work adjacent to occupied homes or apartments from 7 a.m. to 8 p.m., seven days a week. Right-of-way work has its own limits on lane closures and holidays, so check your permit as well." },
    { question: "What equipment suits converting an older industrial building in Garland?", answer: "Plan for material handling and work at height first: a forklift or telehandler for materials, electric scissor lifts for ceilings and overhead systems, and concrete saws and a mini excavator if new utilities go under the slab. Measure door openings and check the floor before choosing machine sizes." },
  ],
  nearbyCities: ["richardson", "mesquite", "rowlett", "wylie", "rockwall", "sachse", "dallas"],
  heroImage: {
    src: "/images/locations/garland-tx-construction-equipment-rental.webp",
    alt: "Forklift carrying a pallet beside a scissor lift at the open warehouse bay of an older masonry building in Garland, Texas",
  },
  guides: [boomLiftGuide, compactGuide],
};

export const grandPrairie: CityEntry = {
  name: "Grand Prairie",
  slug: "grand-prairie",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Grand Prairie runs about 26 miles between Dallas and Fort Worth, from the Great Southwest Industrial District south toward Joe Pool Lake.",
  metaDescription:
    "Construction equipment rentals in Grand Prairie, TX: telehandlers, boom lifts, forklifts and rollers for warehouse, distribution and site work, plus local rules.",
  localIntro: [
    "Grand Prairie sits between Dallas and Fort Worth and runs about 26 miles long and roughly eight miles across at its widest, overlapping three counties. Its northern edge is a short drive south of DFW Airport, and the City says much of the Great Southwest Industrial District, about 80 million square feet of industrial space, lies inside its limits.",
    "That puts warehouse, distribution and manufacturing construction at the center of a lot of Grand Prairie work. Use this page to match equipment to it, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "According to the City, its central location, airport access, rail and interstates keep drawing new warehouse, distribution and manufacturing buildings. Recent industrial, hotel and apartment projects have taken up large tracts in the northern Great Southwest Industrial District, but land remains there, nearby and to the south. A big industrial build moves from clearing and pad grading through slab and wall work to roofing and dock fit-out, so the rental list shifts from rollers and loaders to telehandlers, boom lifts and forklifts as the building rises.",
    "The south end is different ground. The City describes hill country–like terrain around Joe Pool Lake drawing high-end residential development, which means grading, utilities and foundations for subdivisions and custom lots rather than flat industrial pads.",
    "The city's size adds paperwork. TxDOT permits for development work in state highway right-of-way are issued to the City, not the developer, and plans go through the Engineering Department, which lists separate processes for TxDOT's Dallas and Fort Worth districts. Development within 200 feet of a special flood hazard area or floodplain needs a City floodplain permit, and the City's municipal airport has a 4,000-foot runway, which matters for tall equipment nearby.",
    "Weather sets the pace on open pads. The National Weather Service office in Fort Worth notes that spring and fall are the wettest seasons in the Metroplex and that July and August highs are consistently in the 90s, often reaching 100 degrees. Expect lost grading days after storms and plan concrete and roofing work around the heat.",
  ],
  featuredEquipment: [
    { slug: "telehandler-rental", reason: "Setting materials on the roofs and upper walls of new warehouses and manufacturing buildings, and unloading trucks across unpaved pads before the truck court is poured." },
    { slug: "boom-lift-rental", reason: "Wall panel connections, roof edges, dock canopies and exterior lighting on tall industrial buildings, with telescopic booms for long, straight reach from the yard." },
    { slug: "forklift-rental", reason: "Moving pallets and racking components on finished slabs and paved yards during fit-out and move-in. Use a rough-terrain model until the yard is paved." },
    { slug: "compactor-rental", reason: "Smooth-drum and padfoot rollers for building pads, paving subgrade and truck courts, plus rammers and plates for utility trench backfill." },
    { slug: "wheel-loader-rental", reason: "Moving stockpiles, loading trucks and spreading base on large industrial pads where a skid steer would need too many trips." },
    { slug: "excavator-rental", reason: "Detention ponds, storm drain and water and sewer mains for industrial parks, and grading and utilities for subdivisions toward Joe Pool Lake." },
  ],
  siteConsiderations: [
    {
      title: "Allow 72 hours for City locates",
      text: "Texas law requires one-call notice at least 48 hours before excavating, not counting weekends and holidays. For utility work in Grand Prairie's right-of-way, the City's franchise utility permit says City water, sewer, signal and fiber locates are requested by phone with 72 hours' notice, so build in the longer lead time.",
      sources: [sources.utilitiesCode251, sources.grandPrairieFranchisePermit],
    },
    {
      title: "Permits before the first scrape",
      text: "Grand Prairie's Clearing, Grubbing and Earthwork Permit is what allows erosion controls to go in and earth-disturbing work to begin, and the City issues it only after a stormwater pollution prevention plan has been submitted and released. At the state level, TCEQ's construction general permit covers sites disturbing one acre or more that discharge stormwater to surface waters.",
      sources: [sources.grandPrairieEngineeringPermits, sources.tceqConstructionStormwater],
    },
    {
      title: "Floodplain and TxDOT permits",
      text: "Development within 200 feet of a special flood hazard area or floodplain needs a Floodplain Development Permit. Where a project builds or ties into infrastructure in TxDOT right-of-way, the permit is issued to the City, and the City requires it before construction starts.",
      sources: [sources.grandPrairieEngineeringPermits],
    },
    {
      title: "Trench, bore and street-cut rules",
      text: "For utility work in the right-of-way, Grand Prairie requires mechanical tamping of ditch lines to 95 percent Standard Proctor density, doesn't allow boring of any type on Fridays, and doesn't let street cuts stay open overnight without approval. Bore pits must be fenced and can't stay open more than 48 hours, and lane closures need a City-released traffic control plan.",
      sources: [sources.grandPrairieFranchisePermit],
    },
    {
      title: "Construction hours near homes",
      text: "The City's commercial construction guide lists construction hours of 6 a.m. to 10 p.m. when work is within 300 feet of residential property, citing section 13-277 of the City code. Industrial sites that back up to neighborhoods need deliveries and pours inside that window.",
      sources: [sources.grandPrairieCommercialGuide],
    },
    {
      title: "Tall equipment near the airport",
      text: "The City's municipal airport has a 4,000-foot runway. Federal rules require FAA notice for construction more than 200 feet above ground, or construction that exceeds an imaginary surface sloping 100 to 1 out to 20,000 feet from a runway longer than 3,200 feet. The FAA's notice form covers temporary structures such as cranes and must be filed at least 45 days before work starts.",
      sources: [sources.grandPrairieAbout, sources.faaPart77, sources.faaForm7460],
    },
  ],
  faqs: [
    { question: "How much notice do I need for City line locates in Grand Prairie?", answer: "For utility work in the right-of-way, Grand Prairie's franchise utility permit asks for 72 hours' notice for City water, sewer, signal and fiber locates, requested by phone. That's in addition to the Texas 811 ticket, which state law requires at least 48 hours before excavation, excluding weekends and holidays." },
    { question: "Can I start grading a Grand Prairie site before the stormwater plan is approved?", answer: "No. The City's Clearing, Grubbing and Earthwork Permit is what allows erosion controls and earth-disturbing work to begin, and it isn't issued until a stormwater pollution prevention plan has been submitted and released. Line up the plan before you book loaders and rollers." },
    { question: "What equipment does a new warehouse build in Grand Prairie use?", answer: "Site work usually starts with excavators, wheel loaders and rollers for the pad and utilities. As the building goes up, telehandlers and boom lifts take over for walls and roofing, and forklifts handle racking and materials once the slab is in. Share the building height, yard surface and schedule with the provider." },
    { question: "Do I need FAA notice to use a boom lift or crane near the Grand Prairie airport?", answer: "It depends on height and distance. Because the municipal airport's runway is longer than 3,200 feet, FAA notice is required for anything that would exceed a 100:1 surface extending 20,000 feet from the runway, or that is more than 200 feet tall, and temporary cranes count. If you need to file, do it at least 45 days before work starts." },
  ],
  nearbyCities: ["arlington", "irving", "mansfield", "desoto", "cedar-hill", "duncanville", "midlothian", "dallas"],
  heroImage: {
    src: "/images/locations/grand-prairie-tx-construction-equipment-rental.webp",
    alt: "Telescopic boom lift and telehandler at a new tilt-wall concrete warehouse on a dirt pad in Grand Prairie, Texas",
  },
  guides: [boomLiftGuide, sitePrepGuide, telehandlerForkliftGuideLink],
};

export const mesquite: CityEntry = {
  name: "Mesquite",
  slug: "mesquite",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Mesquite is a first-ring suburb east of Dallas at the junction of I-30, I-635, I-20 and US 80, with its remaining open land in the south along I-20.",
  metaDescription:
    "Construction equipment rentals in Mesquite, TX: excavators, rollers, telehandlers and trenchers for new I-20 corridor sites and older-area redevelopment, plus local rules.",
  localIntro: [
    "Mesquite is a first-ring suburb east of Dallas, at the junction of Interstates 30, 635 and 20 and US 80, and home to a Union Pacific intermodal facility that serves the region's logistics sector. Its 2019 comprehensive plan describes a city with two construction markets: an older, largely developed north and a south that still has room to build.",
    "The right rental depends on which part of Mesquite you're working in. Use this page to match equipment to the job, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "The plan estimates that about 69 percent of Mesquite is developed and 31 percent undeveloped, but 9 percent of the city sits in flood hazard areas and is generally unsuitable for development, leaving about 22 percent with real potential. The largest contiguous tracts are in the south, below Cartwright Road and along the Interstate 20 corridor. New construction there means clearing, mass grading, utilities and building pads, so excavators, wheel loaders, trenchers and rollers do most of the work.",
    "Homes built before 1980 are mostly in northern Mesquite, the plan notes, and many existing structures have started to age, so the City looks to redevelopment and infill to reinvigorate older areas. Those jobs suit compact machines: mini excavators for service lines and footings, and lifts and telehandlers for commercial renovations along the highway frontages.",
    "Water and rail cut through the city. North and South Mesquite Creeks run to the East Fork of the Trinity River, which the plan says divides the city between Dallas and Kaufman counties along I-20, and the creeks' flood hazards are a barrier to development. A heavily used railroad splits Mesquite north and south, buffered mostly by industrial land.",
    "Two more factors shape schedules. Mesquite Metro Airport has a 6,000-foot runway and a control tower, which matters for cranes, telehandlers and tall boom lifts on nearby sites. And the National Weather Service office in Fort Worth notes that spring and fall are the wettest seasons in the Metroplex, which is when open grading sites lose the most days.",
  ],
  featuredEquipment: [
    { slug: "excavator-rental", reason: "Mass grading, detention, and water, sewer and storm lines for new development on the open tracts south of Cartwright Road and along I-20." },
    { slug: "compactor-rental", reason: "Rollers for building pads and street subgrade on new southern sites, and plates or rammers for trench backfill and pavement repairs in older neighborhoods." },
    { slug: "telehandler-rental", reason: "Placing roofing, block and steel on new industrial and commercial buildings. Near the airport, check the machine's maximum lift height against FAA notice rules first." },
    { slug: "trencher-rental", reason: "Long, narrow runs for conduit, irrigation and small utilities across new lots and commercial sites, with less spoil to handle than a bucket." },
    { slug: "boom-lift-rental", reason: "Exterior walls, rooflines and canopies on new buildings and on older retail renovations along the highway frontages." },
    { slug: "mini-excavator-rental", reason: "Service line replacements, footings and drainage on older lots in the developed north, where access is tight and existing lines are old." },
  ],
  siteConsiderations: [
    {
      title: "City utility locates 48 hours ahead",
      text: "Texas law requires one-call notice at least 48 hours before digging, not counting weekends and holidays. Mesquite's right-of-way rules for utility work also require requests for locates of City-owned utilities at least 48 hours before construction, state that GIS maps and plans of record don't satisfy the locate requirement, and make the permittee confirm each line's horizontal and vertical location before excavating or boring.",
      sources: [sources.utilitiesCode251, sources.mesquiteRow],
    },
    {
      title: "Right-of-way working hours",
      text: "Under the same rules, work in Mesquite's right-of-way runs from one hour after sunrise until sunset, Monday through Friday. Saturday work needs approval 48 hours in advance, there's no work on Sundays or City holidays except emergencies, and lane closures on major thoroughfares are limited to 8:30 a.m. to 4 p.m. unless the City approves otherwise.",
      sources: [sources.mesquiteRow],
    },
    {
      title: "Construction noise near homes",
      text: "Mesquite adopted a new noise ordinance in 2021. The City's summary lists construction-related activity from 7 a.m. to 8 p.m. Monday through Friday as an affirmative defense, with separate hours for Saturdays, Sundays and holidays. Check the ordinance before scheduling early pours or weekend deliveries next to neighborhoods.",
      sources: [sources.mesquiteNoise],
    },
    {
      title: "Creeks and flood hazard areas",
      text: "The comprehensive plan puts about 9 percent of Mesquite's land in flood hazard areas and treats the creek corridors feeding the East Fork of the Trinity River as a barrier to development. If a site touches a creek corridor, check floodplain requirements with the City of Mesquite before grading.",
      sources: [sources.mesquitePlan],
    },
    {
      title: "Tall equipment near Mesquite Metro Airport",
      text: "The City lists Mesquite Metro Airport's runway at 6,000 feet. Federal rules require FAA notice for construction more than 200 feet above ground, or construction that exceeds an imaginary surface sloping 100 to 1 out to 20,000 feet from a runway longer than 3,200 feet. The FAA's notice form covers temporary structures such as cranes and must be filed at least 45 days before work starts.",
      sources: [sources.mesquiteAirport, sources.faaPart77, sources.faaForm7460],
    },
    {
      title: "Stormwater on open sites",
      text: "Grading the large southern tracts usually disturbs an acre or more. TCEQ's construction general permit covers sites disturbing one acre or more that discharge stormwater to surface waters, and it requires a stormwater pollution prevention plan before construction starts. Spring and fall storms are when silt fence and construction entrances get tested.",
      sources: [sources.tceqConstructionStormwater, sources.nwsDfwClimate],
    },
  ],
  faqs: [
    { question: "Where is new construction happening in Mesquite?", answer: "According to the City's 2019 comprehensive plan, the largest contiguous tracts of undeveloped land are in the south, below Cartwright Road and along the I-20 corridor. The north is mostly developed, so work there leans toward redevelopment and infill of aging buildings." },
    { question: "Do I need to request City locates in Mesquite as well as calling 811?", answer: "For utility work in the right-of-way, Mesquite's rules require requests for locates of City-owned utilities at least 48 hours before construction, and they say GIS maps or plans of record don't count as a locate. Make your Texas 811 request as well, and check with the City of Mesquite on how it takes locate requests for your project." },
    { question: "When can I work in Mesquite's right-of-way?", answer: "From one hour after sunrise until sunset, Monday through Friday. Saturday work needs City approval 48 hours ahead, Sundays and City holidays are off-limits except for emergencies, and lane closures on major thoroughfares run 8:30 a.m. to 4 p.m." },
    { question: "Do I need FAA notice to use a crane or tall lift near Mesquite Metro Airport?", answer: "It depends on height and distance. Because the runway is longer than 3,200 feet, FAA notice is required for anything that would exceed a 100:1 surface extending 20,000 feet from it, or that is more than 200 feet tall, and temporary cranes count. If you need to file, do it at least 45 days before work starts." },
  ],
  nearbyCities: ["garland", "forney", "seagoville", "terrell", "dallas"],
  heroImage: {
    src: "/images/locations/mesquite-tx-construction-equipment-rental.webp",
    alt: "Padfoot soil compactor on a prepared dirt pad with an excavator on a soil pile behind it in Mesquite, Texas",
  },
  guides: [sitePrepGuide, excavatorSizeGuide, trenchSafetyGuideLink],
};

export const carrollton: CityEntry = {
  name: "Carrollton",
  slug: "carrollton",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Carrollton is building walkable, mixed-use development around its Downtown Carrollton and Trinity Mills DART light rail stations.",
  metaDescription:
    "Construction equipment rentals in Carrollton, TX: telehandlers, scissor lifts, mini excavators and generators for transit-oriented infill, plus local site rules.",
  localIntro: [
    "Carrollton is concentrating much of its new construction around its rail stations. In 2005 the City created a Transit Center zoning district around the Downtown Carrollton and Trinity Mills DART light rail stations to encourage development and redevelopment there, and its design standards aim to make those station areas walkable, pedestrian-oriented places with a mix of homes, shops and offices.",
    "Building that way means tight urban sites rather than open pads. Use this page to match equipment to Carrollton work, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "The Transit Center district's goals read like a site logistics brief: buildings close to the sidewalk and street, continuous building frontage along each block, and parking in the middle of blocks or on the street. The City's urban street standards for these districts say pedestrians' needs are to be prioritized above vehicle traffic in all cases. That leaves little room to stage materials or swing a large machine, so telehandlers, compact equipment and well-timed deliveries carry most jobs.",
    "Mid-rise mixed-use buildings are lift work: telehandlers to place framing and materials on upper floors, boom lifts for facades and balconies, and scissor lifts for interiors and storefronts. Below grade, utility connections and footings inside an existing street grid suit mini excavators and skid steers, with close attention to lines already in the ground.",
    "The district is also meant to build on the existing character of Downtown Carrollton, so a lot of work happens beside established businesses and homes. Carrollton's noise ordinance restricts operating construction equipment within 1,000 feet of a residence outside set hours and limits engine-generators overnight, which shapes early starts, late pours and temporary power.",
    "Weather still matters on tight sites. The National Weather Service office in Fort Worth notes that July and August highs are consistently in the 90s and often reach 100 degrees, and that severe weather peaks in spring. Plan lift work around wind and storms, and protect open excavations next to sidewalks before rain.",
  ],
  featuredEquipment: [
    { slug: "telehandler-rental", reason: "Placing framing, block and materials on the upper floors of mid-rise mixed-use buildings when there's no room for a crane, and unloading trucks in tight staging areas." },
    { slug: "scissor-lift-rental", reason: "Interiors, storefronts, ceilings and building systems on level slabs, with electric models for enclosed spaces and finished floors." },
    { slug: "boom-lift-rental", reason: "Facades, balconies and exterior finishes on buildings set close to the sidewalk, where an articulating boom can reach up and over from a narrow strip." },
    { slug: "mini-excavator-rental", reason: "Water, sewer and storm connections and footings inside an established street grid, with existing utilities and neighbors close on every side." },
    { slug: "skid-steer-rental", reason: "Grading, moving base and cleanup on compact sites, plus forks for pallets and a broom to keep streets and sidewalks clear." },
    { slug: "generator-rental", reason: "Temporary power for tools, lighting and site offices before permanent service is live. Carrollton restricts engine-generators from 10 p.m. to 7 a.m., so plan overnight needs another way." },
  ],
  siteConsiderations: [
    {
      title: "Equipment hours near homes",
      text: "Carrollton's noise ordinance makes it unlawful to operate construction equipment or machinery within 1,000 feet of any residence except from 6 a.m. to 8 p.m. on weekdays and 8 a.m. to 7 p.m. on Saturdays. It's barred on Sundays and on New Year's Day, Memorial Day, Independence Day, Labor Day, Thanksgiving and the following Friday, and Christmas Day.",
      sources: [sources.carrolltonNoise],
    },
    {
      title: "Generators overnight",
      text: "The same ordinance lists running engine-generators between 10 p.m. and 7 a.m. as unlawful noise, with an affirmative defense for generators keeping utility service going during a power outage. Plan temporary power so generators shut down overnight.",
      sources: [sources.carrolltonNoise],
    },
    {
      title: "Right-of-way permits and locates",
      text: "Carrollton's right-of-way ordinance requires a construction permit for utility work in the right-of-way, with complete applications at least 10 working days ahead. The City must be told 24 hours before work starts, with the one-call ticket number, and contractors must get locates from all affected utilities at least 48 hours before excavating, then verify line locations by potholing, hand digging or another approved method.",
      sources: [sources.carrolltonRow, sources.utilitiesCode251],
    },
    {
      title: "Hours, lanes and new pavement",
      text: "Under the same ordinance, right-of-way work that doesn't close a lane runs 7 a.m. to 6 p.m. on weekdays, with no work on City holidays except emergencies. Lane closures in school zones and on streets other than residential streets are limited to 8:30 a.m. to 4 p.m., and streets, alleys and sidewalks less than three years old can't be cut without approval.",
      sources: [sources.carrolltonRow],
    },
    {
      title: "Backfill and restore quickly",
      text: "Carrollton requires right-of-way excavations to be filled and compacted within 24 hours and street, alley and sidewalk pavement to be fully restored within 14 days, unless the City allows otherwise in writing. Erosion controls, signs and barricades have to be in place before work begins.",
      sources: [sources.carrolltonRow],
    },
    {
      title: "Lift rules on site",
      text: "OSHA requires boom lift controls to be tested each day before use, allows only authorized persons to operate the lift, and requires a body belt or harness with the lanyard attached to the boom or basket. Scissor lifts fall under OSHA's scaffold rules instead, which rely on guardrails and trained users.",
      sources: [sources.oshaAerialLifts, sources.oshaScissorLifts],
    },
  ],
  faqs: [
    { question: "When can I run construction equipment near homes in Carrollton?", answer: "Within 1,000 feet of a residence, Carrollton allows construction equipment from 6 a.m. to 8 p.m. on weekdays and 8 a.m. to 7 p.m. on Saturdays. It isn't allowed on Sundays or on the holidays listed in the noise ordinance, including Thanksgiving and the Friday after." },
    { question: "Can I run a generator overnight on a Carrollton jobsite?", answer: "Carrollton's noise ordinance treats engine-generators running between 10 p.m. and 7 a.m. as unlawful noise. There's an affirmative defense for generators maintaining utility service during a power outage, but routine site power should be planned to shut down overnight." },
    { question: "What equipment fits a transit-oriented infill site in Carrollton?", answer: "Expect tight staging and buildings set close to the sidewalk. A telehandler for upper-floor materials, boom and scissor lifts for exterior and interior work, and a mini excavator and skid steer for utilities and grading cover most jobs. Measure staging space and overhead lines before choosing sizes." },
    { question: "How quickly do I have to restore a street cut in Carrollton?", answer: "In the right-of-way, excavations have to be filled and compacted within 24 hours and pavement fully restored within 14 days unless the City allows otherwise in writing. Streets, alleys and sidewalks less than three years old can't be cut without approval." },
  ],
  nearbyCities: ["irving", "plano", "lewisville", "flower-mound", "the-colony", "coppell", "farmers-branch", "dallas"],
  heroImage: {
    src: "/images/locations/carrollton-tx-construction-equipment-rental.webp",
    alt: "Telehandler lifting lumber to a wood-frame mid-rise building behind orange barriers in Carrollton, Texas",
  },
  guides: [boomLiftGuide, compactGuide, generatorGuideLink],
};

export const richardson: CityEntry = {
  name: "Richardson",
  slug: "richardson",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Richardson is a 28-square-mile first-tier suburb with little undeveloped land, reinvesting in aging commercial areas and its Innovation District.",
  metaDescription:
    "Construction equipment rentals in Richardson, TX: scissor lifts, boom lifts, forklifts and generators for building upgrades and redevelopment, plus local site rules.",
  localIntro: [
    "Richardson covers about 28 square miles, and the City describes itself as a first-tier suburb with limited undeveloped land and areas of aging development and infrastructure. Since 2009 its comprehensive plans have designated Enhancement Areas where reinvestment and redevelopment are encouraged, and Envision Richardson, the plan approved in November 2024, names five more for study.",
    "That makes upgrading and rebuilding what's already there the core of Richardson construction. Use this page to match equipment to that work, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "The clearest example is the Collins/Arapaho Transit-Oriented Development and Innovation District, a study area of about 1,200 acres around a DART light rail station. The City's vision study lists building upgrades and modernization and shared innovation space among its main strategies, and the 2019 form-based code adds entitlements to encourage reuse, reinvestment and activation of existing buildings. Modernizing an office or flex building is mostly interior and envelope work: scissor lifts for ceilings and systems, boom lifts for facades and glazing, forklifts for materials, and saws for new slab penetrations.",
    "The five Enhancement Areas named in Envision Richardson sit along Campbell, Arapaho, Spring Valley and Belt Line roads, and the City describes them as mostly restaurants, retail centers, small offices, auto-related businesses and older apartments. It envisions mixes of housing with neighborhood-serving retail, office and service uses there, which points to demolition, utility upgrades and new mid-scale buildings on sites surrounded by open businesses and neighborhoods.",
    "Envision Richardson also continues the City's push for transit-oriented development near its DART rail stations, so many sites sit beside rail lines, busy arterials and Central Expressway. Plan deliveries around the City's lane-closure window, and check overhead clearances before a lift or telehandler goes up near power lines.",
    "Weather affects exterior and roof work. The National Weather Service office in Fort Worth notes that thunderstorms and severe weather peak in spring and that July and August highs are consistently in the 90s, often reaching 100 degrees. Check each lift's rated wind limit and keep a weather call in the daily plan.",
  ],
  featuredEquipment: [
    { slug: "scissor-lift-rental", reason: "Ceilings, lighting, HVAC and cabling in office, lab and flex buildings being modernized. Electric slab scissors with non-marking tires suit occupied floors." },
    { slug: "boom-lift-rental", reason: "Facade, glazing and roof-edge work on office buildings, reaching over landscaping and entries from parking lots and drives." },
    { slug: "forklift-rental", reason: "Moving pallets of drywall, ceiling grid, equipment and furniture between trucks, docks and building entries during renovations." },
    { slug: "generator-rental", reason: "Temporary power for tools and lighting during building upgrades, and on redevelopment sites before permanent service is connected." },
    { slug: "mini-excavator-rental", reason: "Utility upgrades, storm connections and footings on redevelopment sites in older commercial corridors, with existing lines and paving all around the work." },
    { slug: "concrete-equipment-rental", reason: "Saws and core drills for new slab penetrations and trenches inside existing buildings, plus mixers and trowels for new flatwork." },
  ],
  siteConsiderations: [
    {
      title: "Right-of-way permits",
      text: "Richardson requires a Right-of-Way Construction Permit for any work in the City's right-of-way or easements, performed to local ordinances and the City's standard construction details. The application includes an annual registration form, plans and a location map.",
      sources: [sources.richardsonRow],
    },
    {
      title: "Lane closures run 9 a.m. to 3:30 p.m.",
      text: "If you'll close a traffic lane or sidewalk, Richardson requires a detailed traffic control plan that complies with the Texas Manual on Uniform Traffic Control Devices, and lane closures are limited to 9 a.m. to 3:30 p.m. Schedule deliveries that need the street inside that window.",
      sources: [sources.richardsonRow],
    },
    {
      title: "Construction noise near homes",
      text: "Richardson's construction noise rule covers building, excavation, demolition, alteration and repair in a residential district or within 300 feet of an occupied home. Before 7 a.m. or after 6 p.m. on weekdays, or at any time on weekends, that work violates the ordinance if its noise exceeds the octave-band limits in the City's zoning ordinance, unless the city manager's office issues a permit for urgent necessity or public safety.",
      sources: [sources.richardsonNoise],
    },
    {
      title: "Call 811 before you dig",
      text: "Texas law requires notice to a one-call center no later than 48 hours before excavating, not counting weekends and holidays, and no earlier than 14 days before. On older commercial sites, compare the marks with any plans you have and expect service lines that predate them.",
      sources: [sources.utilitiesCode251, sources.texas811],
    },
    {
      title: "Six feet from power lines",
      text: "Texas law bars bringing any part of a tool, machine or equipment within six feet of a high voltage overhead line unless the line's operator has been notified at least 48 hours ahead and an arrangement such as de-energizing, relocating or barriers is in place. Check every lift and telehandler setup against nearby lines.",
      sources: [sources.texasHighVoltage],
    },
    {
      title: "Lift rules on site",
      text: "OSHA requires boom lift controls to be tested each day before use, allows only authorized persons to operate the lift, and requires a body belt or harness with the lanyard attached to the boom or basket. Scissor lifts fall under OSHA's scaffold rules instead, which rely on guardrails and trained users.",
      sources: [sources.oshaAerialLifts, sources.oshaScissorLifts],
    },
  ],
  faqs: [
    { question: "What kind of construction happens in Richardson's Innovation District?", answer: "The Collins/Arapaho Transit-Oriented Development and Innovation District covers about 1,200 acres around a DART light rail station. The City's strategies there include upgrading and modernizing buildings and encouraging reuse of existing ones, so a lot of the work is interior renovation, facade work and site improvements around occupied buildings." },
    { question: "When can I close a lane in Richardson?", answer: "Richardson limits traffic lane closures to 9 a.m. to 3:30 p.m., and any lane or sidewalk closure needs a detailed traffic control plan that meets the Texas Manual on Uniform Traffic Control Devices, submitted with the right-of-way permit application." },
    { question: "Can I work on a Saturday near homes in Richardson?", answer: "Within a residential district or 300 feet of an occupied home, weekend construction violates the City's noise ordinance if it exceeds the octave-band noise limits in the zoning ordinance. Quiet interior work may stay within them, but plan loud exterior work, demolition and excavation for weekdays between 7 a.m. and 6 p.m." },
    { question: "Which lift should I rent for an office renovation in Richardson?", answer: "For interior ceilings and systems on a finished floor, an electric slab scissor lift with non-marking tires is usually the fit. For facades, windows and roof edges, an articulating boom lift reaches up and over landscaping and entries. Check door widths, floor load limits and overhead lines before you book." },
  ],
  nearbyCities: ["plano", "garland", "sachse", "university-park", "dallas"],
  heroImage: {
    src: "/images/locations/richardson-tx-construction-equipment-rental.webp",
    alt: "Articulating boom lift behind safety cones at a glass office building at golden hour in Richardson, Texas",
  },
  guides: [boomLiftGuide, compactGuide, generatorGuideLink],
};

export const denton: CityEntry = {
  name: "Denton",
  slug: "denton",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Denton is the Denton County seat north of the Metroplex, home to two major universities and a downtown square that the City is redesigning for walkable reinvestment.",
  metaDescription:
    "Construction equipment rentals in Denton, TX: lifts, telehandlers, excavators and compact machines for university-area, downtown and growth-corridor work, plus local rules.",
  localIntro: [
    "Denton sits at the north end of the Dallas–Fort Worth area as the Denton County seat, with the University of North Texas and Texas Woman's University shaping a large share of the city's housing, commercial and campus-adjacent construction. The City's Denton 2040 Comprehensive Plan, approved March 22, 2022, frames the next decades around growth, reinvestment and quality-of-life investments as demographics and housing preferences shift.",
    "That mix puts lifts and compact earthmoving near the top of many rental lists here: renovations around the Square and campus edges, new multi-family and commercial pads on the edges, and utility work throughout. Use this page to match equipment to Denton work, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "Downtown and the universities set the denser jobs. The City's Design Downtown Denton plan (adopted September 17, 2024) updates priorities around the Square, the transit center and connections toward the campuses, so facade work, tenant finish-outs and mid-rise wood-frame construction call for articulating boom lifts, scissor lifts and telehandlers that fit tight staging strips.",
    "Away from downtown, Denton 2040 and the Development Handbook point applicants toward a structured civil and building process: Pre-Application Conferences, Zoning Compliance Plans, Civil Engineering Plans and Notice to Proceed before private building work begins on projects with public improvements. Larger pads need excavators, rollers and loaders; smaller infill lots lean on mini excavators and skid steers.",
    "Weather and hours matter. The National Weather Service office in Fort Worth notes Metroplex summer highs consistently in the 90s and often 100 degrees, with spring and fall the wettest seasons. Denton's noise ordinance sets construction hours that start earlier in summer (6 a.m. weekdays from June through September) than in the cooler months (7 a.m. weekdays from October through May), with Saturday and Sunday windows that close at 8:30 p.m.",
  ],
  featuredEquipment: [
    { slug: "boom-lift-rental", reason: "Facade, canopy and upper-floor work on downtown and campus-adjacent buildings, where an articulating boom reaches up and over sidewalks, landscaping or a lower roof." },
    { slug: "scissor-lift-rental", reason: "Interior ceilings, lighting and sprinkler work in renovated commercial and multi-family buildings on finished slabs. Electric slab scissors keep exhaust out of occupied floors." },
    { slug: "telehandler-rental", reason: "Placing lumber, roofing and materials on mid-rise wood-frame and mixed-use buildings when staging space is a narrow strip of street or lot." },
    { slug: "excavator-rental", reason: "Detention, utilities and mass grading on growth-corridor pads where Denton's civil process and stormwater rules apply before earthwork starts." },
    { slug: "mini-excavator-rental", reason: "Service connections, footings and short trenches on infill lots near the Square and older neighborhoods, where existing lines have to be found first." },
    { slug: "skid-steer-rental", reason: "Clearing, fine grading and material handling on tight lots where a larger loader cannot turn between buildings and curbs." },
  ],
  siteConsiderations: [
    {
      title: "Seasonal construction hours",
      text: "Denton's Code sec. 17-20(c)(3)(f) limits erection, excavation, demolition, alteration or repair work on any building to 6 a.m.–8:30 p.m. Monday–Friday from June 1 to September 30; 7 a.m.–8:30 p.m. Monday–Friday from October 1 to May 31; 8 a.m.–8:30 p.m. Saturday; and 1 p.m.–8:30 p.m. Sunday. Work outside those hours needs a City Council–approved Noise Ordinance Special Permit.",
      sources: [sources.dentonNoise],
    },
    {
      title: "Right-of-way permits and 48-hour notice",
      text: "ROW work in Denton requires registration and a permit through e-TRAKiT. Properly submitted applications are reviewed within 10 business days. After issuance, and before a Texas 811 ticket, the utility or contractor must notify the city inspector and affected adjacent landowners and residents at least 48 hours before starting, or as the permit specifies.",
      sources: [sources.dentonRow],
    },
    {
      title: "Call 811, then confirm City expectations",
      text: "Texas law requires one-call notice at least 48 hours before excavating, excluding weekends and holidays. Denton's ROW process also requires a ROW Safety Inspection request in e-TRAKiT with 48 hours' notice before commencing work on an issued permit, so build both into the schedule.",
      sources: [sources.utilitiesCode251, sources.texas811, sources.dentonRow],
    },
    {
      title: "Restoration clocks on ROW work",
      text: "For permitted ROW work, Denton expects rubbish and spoil kept clear of the ROW and private property, backfill and compaction of voids within seven business days of excavation, temporary traffic control removed within three business days, and full restoration to City standards within 20 business days after substantial completion of the permitted scope.",
      sources: [sources.dentonRow],
    },
    {
      title: "Public improvements before private building",
      text: "The Development Handbook requires public improvements to be installed, inspected and accepted before private improvement work or building permits on projects that include them, and a Notice to Proceed before construction begins. Line up civil approval and NTP before booking large earthmoving fleets.",
      sources: [sources.dentonDevHandbook],
    },
    {
      title: "Heat and wet seasons",
      text: "NWS Fort Worth notes July and August highs consistently in the 90s and often 100 degrees, with spring and fall the wettest seasons. Plan exterior lift work and open excavations around storms, and use Denton's earlier summer weekday start when heat pushes crews to cooler hours.",
      sources: [sources.nwsDfwClimate, sources.dentonNoise],
    },
  ],
  faqs: [
    { question: "What hours can I run construction equipment in Denton?", answer: "Under Denton's noise ordinance, building construction work is limited to 6 a.m.–8:30 p.m. weekdays from June through September, 7 a.m.–8:30 p.m. weekdays from October through May, 8 a.m.–8:30 p.m. Saturday, and 1 p.m.–8:30 p.m. Sunday. Outside those hours you need a City Council–approved special permit." },
    { question: "Do I need a Denton ROW permit to dig in the street?", answer: "Yes. Denton processes right-of-way permits online through e-TRAKiT after registration, generally reviews complete applications within 10 business days, and requires 48 hours' notice to the inspector and affected adjacent residents before work starts." },
    { question: "What equipment suits downtown Denton renovations?", answer: "Plan for lifts and compact handlers first: articulating boom lifts and scissor lifts for facades and interiors, and telehandlers for materials on tight lots. Measure gate width, overhead lines and staging space before you book." },
    { question: "When can I start grading a Denton site with public improvements?", answer: "After Civil Engineering Plans are approved, pre-construction steps are complete and the City issues Notice to Proceed. Public improvements generally have to be accepted before private building work proceeds. Confirm the sequence with your Development Project Facilitator." },
  ],
  nearbyCities: ["lewisville", "frisco", "carrollton", "little-elm", "corinth", "highland-village", "dallas"],
  heroImage: {
    src: "/images/locations/denton-tx-construction-equipment-rental.webp",
    alt: "Compact track loader and scissor lift on a gravel lot beside an old red-brick building under oak trees in Denton, Texas",
  },
  guides: [boomLiftGuide, compactGuide, excavatorSizeGuide, rentalChecklistGuideLink],
};

export const lewisville: CityEntry = {
  name: "Lewisville",
  slug: "lewisville",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Lewisville sits along I-35E in Denton County, with a historic Old Town core, corridor redevelopment plans and gateway mixed-use sites at the north and south ends of the city.",
  metaDescription:
    "Construction equipment rentals in Lewisville, TX: telehandlers, lifts, excavators and compact machines for Old Town infill and I-35E corridor work, plus local ROW rules.",
  localIntro: [
    "Lewisville stretches along Interstate 35E in southern Denton County, between older neighborhoods around Old Town and larger redevelopment and gateway sites the City has planned in detail. City long-range plans cover Old Town revitalization and transit-oriented development, an I-35E corridor identity and redevelopment framework, and Northern and Southern Gateway mixed-use guides covering hundreds of acres.",
    "That means two rental patterns: compact equipment for brick-and-infill work near Old Town, and heavier earthmoving and lifts for corridor and gateway pads. Use this page to match equipment to the part of Lewisville you're in, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "Old Town is bounded by I-35E, College Street, Railroad Street and Purnell Street. The City regulates development there under the Old Town Development Ordinance with Old Town Design Review Committee review, and it describes the district as retaining early commercial character that new work is expected to respect. Facade, interior and tight-lot builds favor telehandlers, scissor lifts and mini excavators over large earthmovers.",
    "Along I-35E, the City's corridor plans split the eight-mile frontage into zones and aim for new private investment with a clearer identity. North and south gateways (about 300 and 325 acres in the City's planning documents) target mixed-use urban development. Those sites need excavators, rollers, boom lifts and telehandlers as buildings rise from graded pads.",
    "Right-of-way utility work runs through MyGovernmentOnline. The City's engineering division reviews ROW use permit applications for completeness within 30 days and can require missing information within 180 days before an incomplete filing is treated as withdrawn.",
  ],
  featuredEquipment: [
    { slug: "telehandler-rental", reason: "Lifting materials to upper floors on Old Town infill and corridor commercial buildings where street-side staging is narrow." },
    { slug: "scissor-lift-rental", reason: "Interior renovations and exterior wall work on older commercial buildings in Old Town and along the corridor, especially on finished floors." },
    { slug: "boom-lift-rental", reason: "Facade and roof-edge work on taller corridor and gateway buildings, with articulating booms for obstacles and telescopic booms for straight reach." },
    { slug: "mini-excavator-rental", reason: "Utility ties and footings on tight Old Town lots where a full-size excavator cannot stage." },
    { slug: "excavator-rental", reason: "Mass grading, detention and utilities on Northern and Southern Gateway pads and larger I-35E redevelopment sites." },
    { slug: "compactor-rental", reason: "Pad and trench compaction on new mixed-use and commercial sites, including padfoot drums for cohesive North Texas clay." },
  ],
  siteConsiderations: [
    {
      title: "ROW permits through MyGovernmentOnline",
      text: "Lewisville issues right-of-way use permits online. Applications must identify the facility owner, applicant and contractor. Engineering reviews completeness within 30 days and notifies the contractor in writing if information is missing; missing items not supplied within 180 days cause the application to be deemed withdrawn.",
      sources: [sources.lewisvilleRow],
    },
    {
      title: "Call 811 before excavating",
      text: "Texas law requires notice to a one-call center at least 48 hours before excavating, excluding weekends and holidays. On older Old Town lots, allow extra time to find private service lines that franchise locates will not mark.",
      sources: [sources.utilitiesCode251, sources.texas811],
    },
    {
      title: "Old Town design review",
      text: "Development inside the Old Town boundaries is regulated by the Old Town Development Ordinance and reviewed by the Old Town Design Review Committee. Plan equipment and staging that fit the district's tight lots and streetscape expectations, not only the building plans.",
      sources: [sources.lewisvilleOldTown],
    },
    {
      title: "Stormwater on larger sites",
      text: "Sites disturbing one acre or more that discharge stormwater to surface waters generally need coverage under TCEQ's construction general permit, with a stormwater pollution prevention plan before earthwork. Confirm City grading and erosion expectations with Engineering when you apply for related permits.",
      sources: [sources.tceqConstructionStormwater],
    },
    {
      title: "Heat and wet seasons",
      text: "NWS Fort Worth notes Metroplex summer highs in the 90s and often 100 degrees, with spring and fall the wettest seasons. Open corridor pads lose grading days after storms; schedule exterior lift work around heat and wind.",
      sources: [sources.nwsDfwClimate],
    },
    {
      title: "Clay soils",
      text: "Much of North Texas sits on expansive clay described regionally by USDA as Houston Black and related Blackland Prairie soils. Check your parcel in the USDA Web Soil Survey and your geotechnical report before choosing compaction equipment and track versus tire machines.",
      sources: [sources.usdaHoustonBlack, sources.usdaOsd],
    },
  ],
  faqs: [
    { question: "How do I get a Lewisville right-of-way permit?", answer: "Apply online through MyGovernmentOnline for a ROW Use Permit under Engineering. Include the facility owner, applicant and contractor. The City reviews completeness within 30 days and can require additional information; if the missing items are not supplied within 180 days, the application is treated as withdrawn." },
    { question: "What equipment fits Old Town Lewisville work?", answer: "Tight lots and occupied neighbors favor telehandlers, scissor lifts and mini excavators over large earthmovers. Confirm gate width, overhead lines and whether Old Town Design Review applies before you book." },
    { question: "Where is larger site work happening in Lewisville?", answer: "City long-range plans focus larger mixed-use and redevelopment energy on the I-35E corridor and on Northern and Southern Gateway sites of roughly 300 and 325 acres. Those pads typically need excavators, rollers, boom lifts and telehandlers as buildings rise." },
    { question: "Do I need 811 before digging in Lewisville?", answer: "Yes. Texas law requires one-call notice at least 48 hours before excavating, excluding weekends and holidays. Private service lines on older lots are not marked by franchise locates, so plan to find them with plans or potholing." },
  ],
  nearbyCities: ["denton", "carrollton", "frisco", "little-elm", "the-colony", "corinth", "highland-village", "dallas"],
  heroImage: {
    src: "/images/locations/lewisville-tx-construction-equipment-rental.webp",
    alt: "Excavator loading a dump truck next to a wheel loader on a red clay pad by a frontage road in Lewisville, Texas",
  },
  guides: [boomLiftGuide, sitePrepGuide, compactGuide, rentalChecklistGuideLink],
};

export const allen: CityEntry = {
  name: "Allen",
  slug: "allen",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Allen is a Collin County suburb north of Plano, guided by the Allen 2045 Comprehensive Plan as it continues to grow and reinvest across housing, commercial and infrastructure work.",
  metaDescription:
    "Construction equipment rentals in Allen, TX: excavators, compact track loaders, mini excavators and lifts for residential and commercial growth, plus City ROW locate rules.",
  localIntro: [
    "Allen sits in Collin County north of Plano and has spent decades converting open land into neighborhoods, schools and commercial centers along its major thoroughfares. On April 29, 2025, City Council adopted the Allen 2045 Comprehensive Plan as the policy guide for land use, transportation, housing, economic development, parks and infrastructure over the next fifteen to twenty years.",
    "Most Allen rentals support new residential pads, school and civic sites, and commercial nodes at arterial intersections. Use this page to match equipment to that work, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "Allen 2045 replaces the prior 2030 plan and keeps the focus on managed growth rather than unchecked strip development. New subdivisions and commercial pads still need clearing, grading, utilities and compaction before vertical work starts, so excavators, compact track loaders, trenchers and rollers dominate early phases.",
    "As buildings rise, the list shifts to telehandlers, boom lifts and concrete equipment for framing, masonry and exterior finishes. Infill and renovation jobs closer to established neighborhoods favor mini excavators and skid steers that fit between homes.",
    "Utility protection is a City priority. Allen's Right-of-Way Management program reviews and inspects work in City ROW so City utilities stay protected, and it asks applicants to review the interactive GIS utility map before filing.",
  ],
  featuredEquipment: [
    { slug: "excavator-rental", reason: "Mass grading, detention ponds and utility mains on new residential and commercial pads across Allen's remaining developable tracts." },
    { slug: "skid-steer-rental", reason: "Fine grading, backfill and material handling on smaller lots and between existing homes where a larger loader will not fit." },
    { slug: "mini-excavator-rental", reason: "Footings, service connections and short trenches on residential and light commercial sites." },
    { slug: "compactor-rental", reason: "Padfoot and smooth-drum rollers for building pads and pavement subgrade, plus rammers and plates for trench backfill in clay." },
    { slug: "telehandler-rental", reason: "Placing framing, masonry and roofing materials on two-story residential and commercial buildings." },
    { slug: "boom-lift-rental", reason: "Exterior finishes, roof edges and lighting on commercial buildings at arterial nodes." },
  ],
  siteConsiderations: [
    {
      title: "Two locates for City utilities",
      text: "Call Texas 811 for franchise utilities (electric, gas and telecom). For City water, sanitary sewer, storm, signals and street lights, email Locates@allentx.gov at least 48 hours before digging and include the ROW permit number, 811 ticket and a location map. City locates run Monday through Friday. Allen does not locate private water beyond the meter, private sanitary sewer or irrigation.",
      sources: [sources.allenRow, sources.utilitiesCode251, sources.texas811],
    },
    {
      title: "When a ROW permit is required",
      text: "Allen requires a construction permit when you dig in City ROW; in state ROW where the City has utilities; on private property where you encroach on City or North Texas Municipal Water District utilities; or on private property when tying into facilities the City has already accepted (permit covers the tie-in area).",
      sources: [sources.allenRow],
    },
    {
      title: "Allow 10 business days",
      text: "Before applying, review Allen's interactive GIS utility map and email RecordPlans@allentx.gov if you need more detail. Plan on about 10 business days for ROW permit processing. As of March 3, 2026, ROW permits are submitted through the City's FY2027 application link on the ROW Management page.",
      sources: [sources.allenRow],
    },
    {
      title: "Stormwater coverage",
      text: "Sites disturbing one acre or more that discharge stormwater to surface waters generally need TCEQ construction general permit coverage and a stormwater pollution prevention plan before earthwork. Allen notes it will not accept operational control under that permit for franchise utility projects in public ROW.",
      sources: [sources.tceqConstructionStormwater, sources.allenRow],
    },
    {
      title: "Heat and wet seasons",
      text: "NWS Fort Worth notes Metroplex summer highs consistently in the 90s and often 100 degrees, with spring and fall the wettest seasons. Expect lost grading days after storms and plan exterior lift work around heat.",
      sources: [sources.nwsDfwClimate],
    },
    {
      title: "Clay soils",
      text: "USDA describes Houston Black and related Blackland Prairie soils across much of North Texas, with very high shrink-swell. Verify your parcel in the Web Soil Survey and follow the geotechnical report when choosing rollers and track machines.",
      sources: [sources.usdaHoustonBlack, sources.usdaOsd],
    },
  ],
  faqs: [
    { question: "How do I get City utility locates in Allen?", answer: "Email Locates@allentx.gov at least 48 hours before digging, include your ROW permit number, 811 ticket and a location map, and call 811 separately for franchise utilities. Allen locates City water, sewer, storm, signals and street lights on weekdays and does not locate private service lines past the meter or irrigation." },
    { question: "Do I need an Allen ROW permit for work on private property?", answer: "Sometimes. A permit is required when you encroach on City or NTMWD utilities on private property, or when you tie into City-accepted facilities (for the tie-in area). Digging only in City or applicable state ROW also requires a permit." },
    { question: "What equipment is common on new Allen subdivision pads?", answer: "Early work usually needs excavators, compact track loaders or skid steers, trenchers and rollers. As homes and commercial buildings rise, telehandlers and boom lifts take over for materials and exterior finishes." },
    { question: "How long does an Allen ROW permit take?", answer: "Allen asks applicants to allow about 10 business days after reviewing the GIS utility map. Confirm current intake steps on the City's Right-of-Way Management page, which notes the FY2027 online application path." },
  ],
  nearbyCities: ["plano", "mckinney", "frisco", "wylie", "anna", "melissa", "fairview", "dallas"],
  heroImage: {
    src: "/images/locations/allen-tx-construction-equipment-rental.webp",
    alt: "Mini excavator trenching along a new curb with utility flags, a skid steer and new brick homes in Allen, Texas",
  },
  guides: [sitePrepGuide, excavatorSizeGuide, compactGuide, shortVsLongGuideLink],
};

export const flowerMound: CityEntry = {
  name: "Flower Mound",
  slug: "flower-mound",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Flower Mound is a Denton County town between Denton and the Metroplex lakes, known for master-planned growth, Cross Timbers conservation areas and the Lakeside Business District.",
  metaDescription:
    "Construction equipment rentals in Flower Mound, TX: boom lifts, telehandlers, excavators and compact machines for Lakeside commercial and residential work, plus Town construction hours.",
  localIntro: [
    "Flower Mound sits in southern Denton County as a largely master-planned town, with residential neighborhoods, Cross Timbers conservation areas and a Lakeside Business District planned for larger commercial and light-industrial campuses. Town documents describe Lakeside for corporate offices, office and industrial parks, clean manufacturing, hotels and compatible retail, while Cross Timbers areas emphasize low-density housing and preservation.",
    "Commercial campus builds and careful residential work drive most rentals here. Use this page to match equipment to Flower Mound's rules and site types, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "Lakeside and similar commercial pads need the full site-prep-to-vertical sequence: excavators and rollers for the pad, then telehandlers and boom lifts as tilt-wall or low-rise office buildings rise. Landscaped campuses leave limited staging, so machine width and ground protection matter.",
    "Residential and Cross Timbers-adjacent lots favor compact equipment. Mini excavators, skid steers and plate compactors handle service lines, drainage and additions without disturbing more tree cover than the plans allow.",
    "The Town is strict about construction noise. Building Inspections FAQ states construction working hours are limited to 7 a.m. to 7 p.m. Monday through Friday and 9 a.m. to 5 p.m. Saturday and Sunday, enforced by the police department with a zero-tolerance policy for violations.",
  ],
  featuredEquipment: [
    { slug: "boom-lift-rental", reason: "Exterior finishes, curtain wall and roof-edge work on Lakeside low-rise office and light-industrial buildings." },
    { slug: "telehandler-rental", reason: "Moving materials across campus pads and placing loads on upper walls when crane time is limited." },
    { slug: "forklift-rental", reason: "Warehouse and light-industrial fit-out once slabs and truck courts are in, including racking and palletized materials." },
    { slug: "excavator-rental", reason: "Pads, detention and utilities for commercial sites and larger residential sections." },
    { slug: "mini-excavator-rental", reason: "Service lines, drainage and footings on residential lots where tree protection and tight side yards limit machine size." },
    { slug: "skid-steer-rental", reason: "Fine grading, backfill and landscape site work around finished homes and commercial entries." },
  ],
  siteConsiderations: [
    {
      title: "Construction hours with zero tolerance",
      text: "Flower Mound limits construction working hours to 7 a.m.–7 p.m. Monday through Friday and 9 a.m.–5 p.m. Saturday and Sunday. The police department enforces those hours, and the Town's Building Inspections FAQ describes a zero-tolerance policy for violations.",
      sources: [sources.flowerMoundFaq],
    },
    {
      title: "811 plus Town ROW permits",
      text: "Call Texas 811 at least two business days before digging for franchise utilities. For private development or residential excavation in a Town easement or right-of-way, a permit is required; contact Development Engineering at 972-874-6313. CIP projects use CIP Engineering instead.",
      sources: [sources.flowerMoundLocates, sources.utilitiesCode251, sources.texas811],
    },
    {
      title: "Stormwater on acre-plus sites",
      text: "Sites disturbing one acre or more that discharge stormwater to surface waters generally need TCEQ construction general permit coverage and a stormwater pollution prevention plan before earthwork begins.",
      sources: [sources.tceqConstructionStormwater],
    },
    {
      title: "Heat and wet seasons",
      text: "NWS Fort Worth notes Metroplex summer highs in the 90s and often 100 degrees, with spring and fall the wettest seasons. Flower Mound's 7 a.m. weekday start helps crews work cooler hours in summer, but open pads still lose days after heavy rain.",
      sources: [sources.nwsDfwClimate, sources.flowerMoundFaq],
    },
    {
      title: "Clay soils and tree cover",
      text: "USDA's regional Blackland Prairie description applies across much of North Texas; verify your parcel in the Web Soil Survey. Cross Timbers and landscaped campus sites also add tree and drip-line protection that can constrain where excavators and stockpiles sit.",
      sources: [sources.usdaHoustonBlack, sources.usdaOsd],
    },
    {
      title: "OSHA excavation basics",
      text: "Federal rules still apply on every trench: protective systems for trenches five feet or deeper unless in stable rock, spoils and equipment at least two feet from the edge, and daily competent-person inspections.",
      sources: [sources.oshaTrenching],
    },
  ],
  faqs: [
    { question: "What are Flower Mound construction hours?", answer: "7 a.m. to 7 p.m. Monday through Friday, and 9 a.m. to 5 p.m. Saturday and Sunday. The police department enforces those hours, and the Town describes a zero-tolerance policy for violations." },
    { question: "Do I need a permit to dig in a Flower Mound easement?", answer: "Yes for private development or residential excavation in a Town easement or right-of-way. Contact Development Engineering at 972-874-6313. Still call 811 at least two business days ahead for franchise utilities." },
    { question: "What equipment suits a Lakeside Business District build?", answer: "Plan excavators and rollers for the pad, then telehandlers, boom lifts and forklifts as the building and warehouse areas come online. Confirm gate width, slab capacity and delivery routes on landscaped campuses." },
    { question: "Can I start early to beat the summer heat in Flower Mound?", answer: "Weekday work may start at 7 a.m., which is the Town's limit. Earlier starts are not allowed under the published construction hours, even in summer heat." },
  ],
  nearbyCities: ["lewisville", "carrollton", "denton", "grapevine", "keller", "coppell", "southlake", "corinth", "highland-village", "dallas"],
  heroImage: {
    src: "/images/locations/flower-mound-tx-construction-equipment-rental.webp",
    alt: "Telehandler lifting lumber at a wood-frame house with tree-protection fencing around oaks in Flower Mound, Texas",
  },
  guides: [boomLiftGuide, sitePrepGuide, shortVsLongGuideLink],
};

export const mansfield: CityEntry = {
  name: "Mansfield",
  slug: "mansfield",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Mansfield sits southeast of Fort Worth near Joe Pool Lake along US 287 and SH 360, balancing residential growth, highway commercial nodes and an industrial sector in the southwest.",
  metaDescription:
    "Construction equipment rentals in Mansfield, TX: excavators, rollers, telehandlers and lifts for residential and US 287/SH 360 commercial work, plus City grading and ROW permits.",
  localIntro: [
    "Mansfield lies about 18 miles southeast of downtown Fort Worth and 26 miles from downtown Dallas, along US Highway 287 and State Highway 360 near Joe Pool Lake, spanning parts of Tarrant, Johnson and Ellis counties. The City's 2012 Land Use Plan describes a community that wants quality residential and commercial growth while keeping a hometown character, with regional commercial nodes along the two highways and industrial land concentrated south of downtown.",
    "New neighborhoods, highway commercial and southwest industrial jobs drive most equipment rentals. Use this page to match machines to Mansfield work, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "When the Land Use Plan was written, roughly 58 percent of Mansfield's land was developed, with single-family housing the largest use. Remaining growth still means subdivision pads, schools and neighborhood commercial nodes, so excavators, rollers, trenchers and compact track loaders handle early site work.",
    "Along US 287 and SH 360, the plan identifies regional commercial centers with big-box, hotel and restaurant uses that draw from beyond the city. Those sites need telehandlers, boom lifts and forklifts as buildings and parking fields go up. Southwest industrial tracts support warehousing and manufacturing, with the plan noting remaining industrial acreage that depends on water and sewer readiness.",
    "Engineering Services reviews public infrastructure for private development and lists ROW, floodplain, grading and fill, and public infrastructure connection permits. Non-emergency utility installations in ROW require a no-cost ROW permit and plan submittal.",
  ],
  featuredEquipment: [
    { slug: "excavator-rental", reason: "Subdivision grading, detention and utilities, plus industrial pad work in the southwest sector." },
    { slug: "compactor-rental", reason: "Building pads and pavement subgrade on residential and commercial sites; Mansfield's electric/ROW guidelines also call for 95 percent Standard Proctor trench compaction in ROW work." },
    { slug: "telehandler-rental", reason: "Framing, masonry and roofing materials on residential and highway commercial buildings." },
    { slug: "boom-lift-rental", reason: "Exterior finishes and roof edges on commercial buildings at US 287 and SH 360 nodes." },
    { slug: "wheel-loader-rental", reason: "Moving stockpiles and loading trucks on larger residential and industrial pads." },
    { slug: "skid-steer-rental", reason: "Fine grading, backfill and site cleanup on smaller lots and between phases of a subdivision." },
  ],
  siteConsiderations: [
    {
      title: "Grading, floodplain and ROW permits",
      text: "Mansfield Engineering lists Grading and Fill, Floodplain Development, ROW, Public Infrastructure Connection and Temporary Batch Plant permits. Confirm which apply before the first scrape, especially near mapped floodplain or when tying into public water, sewer or streets.",
      sources: [sources.mansfieldEngineering],
    },
    {
      title: "ROW permit for non-emergency utility work",
      text: "The City's electric and street-light design guidelines state that non-emergency installations require a Right-of-Way Permit at no cost, with plans submitted on all projects. Wet utilities are field-located by Field Operations under normal locate standards, and trench compaction must meet a minimum 95 percent Standard Proctor.",
      sources: [sources.mansfieldElectricRow],
    },
    {
      title: "Call 811 before digging",
      text: "Texas law requires one-call notice at least 48 hours before excavating, excluding weekends and holidays. Coordinate City water and sewer locates with Field Operations as Engineering directs for your permit type.",
      sources: [sources.utilitiesCode251, sources.texas811, sources.mansfieldElectricRow],
    },
    {
      title: "Stormwater on acre-plus sites",
      text: "Sites disturbing one acre or more that discharge stormwater to surface waters generally need TCEQ construction general permit coverage and a stormwater pollution prevention plan before earthwork.",
      sources: [sources.tceqConstructionStormwater],
    },
    {
      title: "Heat and wet seasons",
      text: "NWS Fort Worth notes Metroplex summer highs in the 90s and often 100 degrees, with spring and fall the wettest seasons. Open subdivision pads along the southern growth edge lose grading days after storms.",
      sources: [sources.nwsDfwClimate],
    },
    {
      title: "Clay soils",
      text: "USDA's Houston Black and Blackland Prairie descriptions cover much of North Texas, with high shrink-swell that affects footings and compaction. Check the Web Soil Survey and the geotechnical report before choosing padfoot versus smooth-drum rollers.",
      sources: [sources.usdaHoustonBlack, sources.usdaOsd],
    },
  ],
  faqs: [
    { question: "Do I need a Mansfield permit before grading?", answer: "Often yes. Engineering lists Grading and Fill and Floodplain Development permits among others. Confirm the right permit set before mobilizing excavators and rollers, especially near floodplain or when connecting to public infrastructure." },
    { question: "Is a Mansfield ROW permit free for utility work?", answer: "The City's electric and street-light guidelines say non-emergency installations require a Right-of-Way Permit at no cost, with plans submitted. Emergency rules differ; follow Engineering's current application links." },
    { question: "What equipment suits a new Mansfield subdivision?", answer: "Early phases usually need excavators, wheel loaders or skid steers, trenchers and rollers. Telehandlers and boom lifts arrive when framing and exterior finishes start. Share pad size, soil report and schedule with the provider." },
    { question: "Where is industrial construction concentrated in Mansfield?", answer: "The 2012 Land Use Plan places most industrial land south of downtown along S. Main Street and notes remaining industrial acreage whose readiness depends on water and sewer infrastructure. Confirm current zoning and utilities with the City before planning heavy equipment." },
  ],
  nearbyCities: ["arlington", "grand-prairie", "desoto", "cedar-hill", "burleson", "midlothian", "cleburne", "benbrook", "forest-hill", "dallas", "fort-worth"],
  heroImage: {
    src: "/images/locations/mansfield-tx-construction-equipment-rental.webp",
    alt: "Motor grader and smooth-drum roller working a large graded clay site with two workers in hi-vis in Mansfield, Texas",
  },
  guides: [sitePrepGuide, excavatorSizeGuide, rentalChecklistGuideLink],
};

// Batch 5 (2026-10-22): next uncovered DFW cities by 2020 Census size.

export const northRichlandHills: CityEntry = {
  name: "North Richland Hills",
  slug: "north-richland-hills",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "North Richland Hills is a northeast Tarrant County city on SH 26, SH 183 and IH 820, with two TEXRail station districts and a nearly built-out street network.",
  metaDescription:
    "Construction equipment rentals in North Richland Hills, TX: compact loaders, mini excavators, lifts and telehandlers for TOD infill and redevelopment, plus City ROW and hours rules.",
  localIntro: [
    "North Richland Hills sits in northeastern Tarrant County on State Highways 26 and 183 and Interstate 820, northeast of downtown Fort Worth and west of DFW Airport. The City's transportation plan describes a roadway network that is nearly at build-out, aging infrastructure, and a community maturing through redevelopment and more intense land uses.",
    "That makes much of the work here infill, utility replacement and mixed-use building around the two TEXRail station districts. Use this page to match machines to North Richland Hills work, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "The City's plan names three districts that shape future development: HomeTown, a master-planned mixed-use neighborhood bounded by Mid-Cities Boulevard, Davis Boulevard and Boulevard 26; the Smithfield TOD, planned as a walkable neighborhood around its TEXRail station; and the Iron Horse TOD next to IH 820, planned for mixed use with park-and-ride and regional retail. Both station areas are governed by a form-based Transit Oriented Development Code.",
    "Station-area and HomeTown projects tend to be multi-story buildings on lots with streets, trails and neighbors already in place. Telehandlers and boom lifts handle the vertical work, while compact track loaders and mini excavators fit tight utility and flatwork phases. Vacant parcels along Iron Horse Boulevard and big-box frontage on IH 820 are expected to develop or intensify, which brings larger site-prep packages.",
    "Older parts of the city were built before sidewalks were always required, and the plan points to gaps and aging infrastructure. Expect sidewalk, driveway approach and utility replacement work in the public right-of-way, which needs a City ROW permit and separate locates for City water and sewer.",
  ],
  featuredEquipment: [
    { slug: "skid-steer-rental", reason: "Flatwork prep, backfill and cleanup on infill lots and driveway approach replacements where space is tight." },
    { slug: "mini-excavator-rental", reason: "Water, sewer and service line work in older neighborhoods and around TOD streetscapes." },
    { slug: "telehandler-rental", reason: "Placing framing and masonry materials on multi-story mixed-use buildings in HomeTown and the station districts." },
    { slug: "boom-lift-rental", reason: "Facade and canopy work on mixed-use and retail buildings that front finished streets and trails." },
    { slug: "concrete-equipment-rental", reason: "Sidewalk, approach and flatwork replacement, which the City permits as paving work." },
    { slug: "compactor-rental", reason: "Trench and subgrade compaction under restored pavement and new flatwork." },
  ],
  siteConsiderations: [
    {
      title: "ROW permit before any work in the right-of-way",
      text: "The City requires a Right-of-Way Permit for any construction, maintenance or excavation in the public right-of-way, for private contractors, residents and franchise utilities. Applications need a project description, scope, site plan, proof of insurance and a traffic control plan when traffic or pedestrians are affected. The City asks for two to three business days of review; work may not start until the permit is issued and displayed on site, and permits are valid for 30 days unless extended.",
      sources: [sources.nrhPermits],
    },
    {
      title: "Texas811 plus City water and sewer locates",
      text: "The City states that 811 does not mark City-owned water or sewer lines. Notify Texas811 for franchise utilities, and note that an approved NRH ROW permit serves as the request for the City to mark its water and sewer mains. Excavation may begin only after 811 has cleared the site and the ROW permit is issued.",
      sources: [sources.nrhPermits, sources.utilitiesCode251, sources.texas811],
    },
    {
      title: "Outdoor construction hours change with daylight saving time",
      text: "Code sec. 98-61(b) prohibits outdoor construction from 7 p.m. to 7 a.m. during Central Standard Time and from 8 p.m. to 6 a.m. during daylight saving time, on Sundays, and on New Year's Day, Memorial Day, July 4, Labor Day, Thanksgiving and Christmas. Appeals go to the building official in writing. Schedule deliveries and early starts around the current season.",
      sources: [sources.nrhConstructionHours],
    },
    {
      title: "Paving permits for approaches and sidewalks",
      text: "Rebuilding driveway approaches, driveways and sidewalks needs a Paving Permit with a traffic control plan, site plan and insurance. New approaches and sidewalks are tied to civil and building plans. Contractors must register with the City before permits are issued.",
      sources: [sources.nrhPermits],
    },
    {
      title: "Station districts and form-based code",
      text: "Smithfield and Iron Horse are governed by the Transit Oriented Development Code, which sets street types and building standards. Confirm staging, street closures and access early on these sites, because both districts prioritize pedestrians and trail users.",
      sources: [sources.nrhTransportationContext],
    },
    {
      title: "Heat, storms and clay",
      text: "NWS Fort Worth notes Metroplex summer highs in the 90s and often 100 degrees, with spring and fall the wettest seasons. USDA's Houston Black description covers much of North Texas; check the geotechnical report and Web Soil Survey before choosing compaction equipment.",
      sources: [sources.nwsDfwClimate, sources.usdaHoustonBlack],
    },
  ],
  faqs: [
    { question: "Do I need a permit to work in a North Richland Hills street or easement?", answer: "Yes. The City requires a Right-of-Way Permit for any construction, maintenance or excavation in the public right-of-way, and the permit must be issued and displayed on site before work starts. Allow two to three business days for review." },
    { question: "Will 811 mark North Richland Hills water and sewer lines?", answer: "No. The City says 811 does not mark City-owned water or sewer lines. Notify Texas811 for franchise utilities; the approved City ROW permit serves as the request for City water and sewer locates." },
    { question: "What are construction hours in North Richland Hills?", answer: "Outdoor construction is not allowed from 7 p.m. to 7 a.m. during Central Standard Time or 8 p.m. to 6 a.m. during daylight saving time, on Sundays, or on six listed holidays. Appeals go to the building official in writing." },
    { question: "What equipment suits work near the TEXRail station districts?", answer: "Compact machines for utilities and flatwork, plus telehandlers and boom lifts for multi-story mixed-use buildings. Share lot size, staging space and street access with the provider, since both station areas are planned around pedestrians." },
  ],
  nearbyCities: ["euless", "arlington", "bedford", "haltom-city", "keller", "hurst", "colleyville", "fort-worth", "saginaw", "dallas"],
  heroImage: {
    src: "/images/locations/north-richland-hills-tx-construction-equipment-rental.webp",
    alt: "Yellow telehandler lifting a lumber pallet onto a 3-story wood-framed building, mini excavator by a new sidewalk",
  },
  guides: [utilityLocatesGuideLink, compactGuide, telehandlerForkliftGuideLink],
};

export const rowlett: CityEntry = {
  name: "Rowlett",
  slug: "rowlett",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Rowlett lies in northeastern Dallas County and western Rockwall County, bordered by Lake Ray Hubbard on the east and south and Rowlett Creek on the west.",
  metaDescription:
    "Construction equipment rentals in Rowlett, TX: excavators, loaders, rollers and lifts for lakeside and form-based district work, plus City grading, ROW and floodplain rules.",
  localIntro: [
    "Rowlett is in northeastern Dallas County and western Rockwall County, east of Garland, with Lake Ray Hubbard along its east and south edges and Rowlett Creek on the west. The Handbook of Texas ties the city's building boom to the lake's completion in 1971.",
    "Its comprehensive plan, Realize Rowlett 2020, steers growth into a set of form-based districts, so equipment needs swing between lakeside and greenfield site work and denser mixed-use building. Use this page to match machines to Rowlett work, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "Realize Rowlett 2020 was adopted in 2011, followed in 2012 by a Form Based Code and Strategic Downtown Plan. The City lists seven areas rezoned to form-based districts: Woodside Living, Healthy Living, Signature Gateway, Downtown, Center for Commerce and Industry, and North Shore (north and south). Each comes with its own zoning document, so check the district before planning staging and building height.",
    "Downtown and gateway districts point to multi-story mixed-use buildings, where telehandlers and boom lifts do most of the lifting and compact equipment handles utilities. North Shore and the commerce and industry district involve larger pads and roadway work, which call for excavators, wheel loaders and rollers.",
    "Water shapes many sites. Development Engineering handles floodplain management under FEMA and City rules, administers the stormwater program, and issues grading and right-of-way permits. Lake- and creek-adjacent work often needs extra planning for drainage, erosion control and wet-weather access.",
  ],
  featuredEquipment: [
    { slug: "excavator-rental", reason: "Pad grading, detention and utility work on North Shore and commerce district sites." },
    { slug: "wheel-loader-rental", reason: "Moving stockpiles and loading trucks on larger graded sites and roadway packages." },
    { slug: "compactor-rental", reason: "Building pads and pavement subgrade, plus trench backfill in City right-of-way." },
    { slug: "telehandler-rental", reason: "Material placement on multi-story buildings in the Downtown and Signature Gateway districts." },
    { slug: "boom-lift-rental", reason: "Exterior finishes on mixed-use and commercial buildings in form-based districts." },
    { slug: "skid-steer-rental", reason: "Fine grading, erosion-control installation and cleanup on residential and lakeside lots." },
  ],
  siteConsiderations: [
    {
      title: "Grading permit for moving dirt",
      text: "Rowlett requires a Grading Permit to add, remove or move dirt on a lot or subdivision. Apply through the City's MyGov portal before the first load of fill arrives or leaves.",
      sources: [sources.rowlettDevEngineering],
    },
    {
      title: "ROW permit and contractor registration",
      text: "A Right-of-Way Permit is required for work in the City's right-of-way. A complete application includes a valid DCAD or RCAD address, a map or site plan with street names, and any fee due; complex or long projects may need a full set of drawings. The City will not issue ROW permits or authorize civil plans for contractors that are not registered.",
      sources: [sources.rowlettDevEngineering],
    },
    {
      title: "Floodplain and stormwater",
      text: "Development Engineering manages floodplain development under FEMA and City ordinances and administers the stormwater program. Sites disturbing one acre or more that discharge to surface waters generally need TCEQ construction general permit coverage and a stormwater pollution prevention plan.",
      sources: [sources.rowlettDevEngineering, sources.tceqConstructionStormwater],
    },
    {
      title: "Call 811 before digging",
      text: "Texas law requires notice through the one-call system at least 48 hours before excavating, excluding weekends and holidays. Ask Rowlett Development Engineering how City-owned lines are located for your permit.",
      sources: [sources.utilitiesCode251, sources.texas811],
    },
    {
      title: "Construction hours: confirm with the City",
      text: "City sources publish different construction hours, so this page does not state a schedule. Confirm current hours for your permit type with Rowlett Development Engineering or Building Inspections before planning early starts, Saturday work or deliveries.",
      sources: [sources.rowlettDevEngineering],
    },
    {
      title: "Storms and wet ground",
      text: "NWS Fort Worth notes that spring and fall are the wettest seasons and that hail, damaging winds and flooding occur nearly every year. Lakeside and creek-adjacent pads can lose working days after storms, so plan tracked machines and ground protection.",
      sources: [sources.nwsDfwClimate],
    },
  ],
  faqs: [
    { question: "Do I need a permit to grade a lot in Rowlett?", answer: "Yes. Rowlett requires a Grading Permit to add, remove or move dirt on a lot or subdivision. Apply through the City's MyGov portal before mobilizing excavators or loaders." },
    { question: "Can an unregistered contractor get a Rowlett ROW permit?", answer: "No. The City says it will not issue Right-of-Way Permits or authorize civil plans unless the contractor is registered. Register through MyGov before you schedule equipment delivery." },
    { question: "What are Rowlett's construction hours?", answer: "City sources give different figures, so confirm current hours for your permit type with Development Engineering or Building Inspections before planning early, late or Saturday work." },
    { question: "What equipment fits Rowlett's form-based districts?", answer: "Downtown and gateway districts lean toward telehandlers, boom lifts and compact utility equipment for mixed-use buildings. Larger North Shore and commerce district sites add excavators, wheel loaders and rollers." },
  ],
  nearbyCities: ["garland", "wylie", "rockwall", "greenville", "sachse", "dallas"],
  heroImage: {
    src: "/images/locations/rowlett-tx-construction-equipment-rental.webp",
    alt: "Excavator and smooth-drum roller on a graded clay pad with silt fence, lake and tree line behind, overcast sky",
  },
  guides: [sitePrepGuide, utilityLocatesGuideLink, excavatorSizeGuide],
};

export const euless: CityEntry = {
  name: "Euless",
  slug: "euless",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Euless is in Tarrant County at State Highways 10 and 183, on the southwest side of DFW Airport and north of the West Fork of the Trinity River.",
  metaDescription:
    "Construction equipment rentals in Euless, TX: telehandlers, lifts, forklifts and compact equipment near DFW Airport, plus City work hours, permits and FAA notice rules.",
  localIntro: [
    "Euless sits at State Highways 10 and 183 in Tarrant County, on the southwest side of Dallas-Fort Worth International Airport and north of the West Fork of the Trinity River. The Handbook of Texas traces much of its postwar growth to the airfield on its eastern edge and to aviation employers that moved in.",
    "Airport-adjacent commercial work, highway frontage and established neighborhoods drive most rentals here. Use this page to match machines to Euless work, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "Commercial buildings, hotels and service businesses near the airport and along SH 183 and SH 10 call for telehandlers, boom lifts and forklifts during shell and fit-out work. Tall equipment near the airport also raises FAA notice questions that most suburban sites never face.",
    "Neighborhood projects such as room additions, driveway approaches and utility repairs are on the City's list of work that needs a permit. Compact track loaders, mini excavators and plate compactors fit those lots.",
    "Euless Engineering reviews public and private projects, and the paving, drainage, water and wastewater design criteria live in the Unified Development Code. Private development work must tie into at least two of the City's 31 horizontal and vertical control monuments, and Engineering keeps water and sewer locator maps showing the general location of mains.",
  ],
  featuredEquipment: [
    { slug: "telehandler-rental", reason: "Placing materials on commercial and hospitality buildings along SH 183 and near the airport." },
    { slug: "boom-lift-rental", reason: "Facade, signage-structure and roofline work on commercial buildings; check FAA notice needs near runways." },
    { slug: "forklift-rental", reason: "Unloading and staging materials on paved commercial lots and in warehouse fit-outs." },
    { slug: "skid-steer-rental", reason: "Driveway approach, flatwork and backfill work on established residential lots." },
    { slug: "mini-excavator-rental", reason: "Service line and drainage repairs where Engineering's locator maps show nearby mains." },
    { slug: "scissor-lift-rental", reason: "Interior ceiling, sprinkler and electrical work during commercial finish-outs." },
  ],
  siteConsiderations: [
    {
      title: "Weekday building-work hours",
      text: "The Euless noise article lists building erection, excavation, demolition, alteration or repair outside 7 a.m. to 6 p.m. on weekdays among prohibited nuisances, unless the City Council issues a permit for urgent necessity in the interest of public safety. Plan deliveries and noisy work inside that window.",
      sources: [sources.eulessNoise],
    },
    {
      title: "FAA notice for tall equipment near DFW Airport",
      text: "Federal rules require FAA notice for construction or alteration above 200 feet, or above a 100-to-1 surface within 20,000 feet of runways longer than 3,200 feet. Temporary structures such as cranes count. Euless sits on the southwest side of DFW Airport, so check boom and crane heights before booking.",
      sources: [sources.faaPart77, sources.faaForm7460, sources.tshaEuless],
    },
    {
      title: "Permits and control monuments",
      text: "Euless requires permits for new construction, room additions, remodels with structural changes, driveway approaches and other listed work. Private development must tie into at least two City control monuments, and design criteria for paving, drainage, water and wastewater are in the Unified Development Code.",
      sources: [sources.eulessBuilding, sources.eulessEngineering],
    },
    {
      title: "Locate mains before digging",
      text: "Texas law requires one-call notice at least 48 hours before excavating, excluding weekends and holidays. Euless Engineering also provides water and sanitary sewer locator maps showing the size and general location of mains; use them for planning, not as a substitute for locates.",
      sources: [sources.utilitiesCode251, sources.texas811, sources.eulessEngineering],
    },
    {
      title: "Summer inspection limits",
      text: "From May through September, the Building Inspections Division does not inspect confined spaces or attics after noon because of heat. Book those inspections in the morning so lifts and crews aren't idle waiting.",
      sources: [sources.eulessBuilding],
    },
    {
      title: "Heat and storms",
      text: "NWS Fort Worth notes Metroplex summer highs in the 90s and often 100 degrees, with severe weather peaking in spring. Plan lift work around wind and storms.",
      sources: [sources.nwsDfwClimate],
    },
  ],
  faqs: [
    { question: "What hours can construction run in Euless?", answer: "The City's noise article treats building erection, excavation, demolition, alteration or repair outside 7 a.m. to 6 p.m. on weekdays as a nuisance, unless the City Council grants a permit for urgent necessity. Plan noisy work and deliveries within that window." },
    { question: "Do I need FAA approval to use a tall boom or crane in Euless?", answer: "Possibly. Federal rules require FAA notice for structures above 200 feet or above a slope surface near runways longer than 3,200 feet, including temporary cranes. Euless sits on the southwest side of DFW Airport, so check heights early and file Form 7460-1 if required." },
    { question: "Can I use Euless utility maps instead of calling 811?", answer: "No. Engineering's water and sewer locator maps show general locations for planning. Texas law still requires one-call notice before excavating, at least 48 hours ahead excluding weekends and holidays." },
    { question: "What equipment suits commercial work near DFW Airport?", answer: "Telehandlers, boom lifts and forklifts for shell and fit-out work, plus scissor lifts inside. Share building height, lot layout and airport proximity with the provider." },
  ],
  nearbyCities: ["irving", "arlington", "north-richland-hills", "grapevine", "bedford", "haltom-city", "hurst", "colleyville", "dallas"],
  heroImage: {
    src: "/images/locations/euless-tx-construction-equipment-rental.webp",
    alt: "Telehandler and forklift staging materials at a steel building frame on a paved lot, jet overhead",
  },
  guides: [telehandlerForkliftGuideLink, boomLiftGuide, utilityLocatesGuideLink],
};

export const wylie: CityEntry = {
  name: "Wylie",
  slug: "wylie",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Wylie is on State Highway 78 in south central Collin County, south of Lake Lavon, and has spread into Rockwall and Dallas counties.",
  metaDescription:
    "Construction equipment rentals in Wylie, TX: excavators, rollers, trenchers and telehandlers for residential and SH 78 work, plus City hours, grading and Saturday permit rules.",
  localIntro: [
    "Wylie sits on State Highway 78 sixteen miles south of McKinney in south central Collin County, with Lake Lavon five miles north of the original town and city limits that now reach into Rockwall and Dallas counties. The Handbook of Texas ties its growth to the railroads, the Blackland Prairie farm economy, the lake, and later the expansion of the Dallas urban area.",
    "Residential growth and commercial work along SH 78 drive most equipment rentals. Use this page to match machines to Wylie work, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "New neighborhoods mean grading, utilities and pads, so excavators, trenchers, rollers and compact track loaders handle early phases. Telehandlers arrive with framing and roofing materials, and skid steers come back for final grade and flatwork.",
    "The City guides development through its adopted Envision Wylie Comprehensive Plan. Commercial pads along SH 78 and around the historic downtown add lifts and material handlers to the mix, often on sites next to existing homes.",
    "Wylie enforces construction hours firmly. Building Inspections states that stop work orders are issued on the spot for violations, and deliveries are prohibited outside the approved hours, so delivery windows matter as much as machine choice.",
  ],
  featuredEquipment: [
    { slug: "excavator-rental", reason: "Subdivision grading, detention and utility installation on new residential ground." },
    { slug: "trencher-rental", reason: "Long utility and irrigation runs across new phases." },
    { slug: "compactor-rental", reason: "Building pads, street subgrade and trench backfill on Blackland Prairie clay." },
    { slug: "skid-steer-rental", reason: "Final grade, flatwork prep and erosion-control installation on residential lots." },
    { slug: "telehandler-rental", reason: "Framing, roofing and masonry materials on houses and SH 78 commercial buildings." },
    { slug: "boom-lift-rental", reason: "Exterior work on commercial buildings along SH 78 and downtown." },
  ],
  siteConsiderations: [
    {
      title: "Construction and delivery hours",
      text: "Wylie allows construction from 7 a.m. to 9 p.m. Monday through Saturday, with no work on Sundays or the eleven federal holidays (Ordinance No. 2024-31). Deliveries are prohibited outside those hours, stop work orders are issued on the spot, and continued violations draw citations.",
      sources: [sources.wylieConstructionHours],
    },
    {
      title: "Saturday work on engineering permits",
      text: "Engineering says Saturday work is not guaranteed. Construction on Saturday requires a permit and a City inspector on site; email Engineering the preceding Thursday morning to confirm an inspector and pay the Saturday fee by noon that Thursday. Utility contractors must notify Engineering for Saturday work by the preceding Thursday.",
      sources: [sources.wylieEngineeringApplications, sources.wylieConstructionHours],
    },
    {
      title: "Stormwater on acre-plus sites",
      text: "Sites disturbing one acre or more that discharge stormwater to surface waters generally need TCEQ construction general permit coverage and a stormwater pollution prevention plan before earthwork. Ask Wylie Engineering which City grading and erosion-control submittals apply; engineering plans and permits are filed through CitizenServe.",
      sources: [sources.tceqConstructionStormwater, sources.wylieEngineeringApplications],
    },
    {
      title: "ROW construction permits and registration",
      text: "Construction Permit and Contractor Registration applications for the right-of-way are submitted online through the City's CitizenServe portal; registration is good for one year. The former ROW permit email has been discontinued.",
      sources: [sources.wylieRow, sources.wylieEngineering],
    },
    {
      title: "Call 811 before digging",
      text: "Texas law requires one-call notice at least 48 hours before excavating, excluding weekends and holidays.",
      sources: [sources.utilitiesCode251, sources.texas811],
    },
    {
      title: "Clay soils and wet seasons",
      text: "The Handbook of Texas places Wylie in the Blackland Prairie, and USDA describes Houston Black, the signature Blackland Prairie soil, as very high in shrink-swell. NWS Fort Worth notes spring and fall are the wettest seasons. Check the geotechnical report before choosing padfoot or smooth-drum rollers.",
      sources: [sources.tshaWylie, sources.usdaHoustonBlack, sources.nwsDfwClimate],
    },
  ],
  faqs: [
    { question: "What are construction hours in Wylie?", answer: "7 a.m. to 9 p.m. Monday through Saturday, with no work on Sundays or the eleven federal holidays. Deliveries are also prohibited outside those hours, and the City issues stop work orders on the spot for violations." },
    { question: "Can I work on a Saturday under a Wylie engineering permit?", answer: "Only with approval. Engineering says Saturday construction requires a permit and a City inspector on site. Email Engineering the preceding Thursday morning and pay the fee by noon Thursday; Saturday work is not guaranteed." },
    { question: "Where do I file engineering and ROW permits in Wylie?", answer: "Online through the City's CitizenServe portal. Construction Permit and Contractor Registration applications for the right-of-way are filed there, registration is good for one year, and the old ROW permit email has been discontinued." },
    { question: "What equipment suits a new Wylie subdivision?", answer: "Excavators, trenchers, rollers and compact track loaders for early site work, then telehandlers for framing and roofing. Share pad size, soil report and delivery windows with the provider." },
  ],
  nearbyCities: ["allen", "rowlett", "garland", "rockwall", "greenville", "sachse", "murphy", "royse-city", "dallas"],
  heroImage: {
    src: "/images/locations/wylie-tx-construction-equipment-rental.webp",
    alt: "Trencher and compact track loader beside a fresh utility trench in a subdivision with framed houses at golden hour",
  },
  guides: [sitePrepGuide, utilityLocatesGuideLink, shortVsLongGuideLink],
};

export const desoto: CityEntry = {
  name: "DeSoto",
  slug: "desoto",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "DeSoto is twelve miles south of Dallas in southern Dallas County, served by Interstates 35 and 20 and US 67, with Ten Mile Creek running through it.",
  metaDescription:
    "Construction equipment rentals in DeSoto, TX: excavators, loaders, compactors and telehandlers for residential and I-35E corridor work, plus City hours, grading and ROW rules.",
  localIntro: [
    "DeSoto is twelve miles south of Dallas on Interstate highways 35 and 20, US Highway 67 and Ten Mile Creek in southern Dallas County. It is bordered by Lancaster, Glenn Heights, Cedar Hill, Duncanville and Dallas, and the Handbook of Texas describes steady residential, commercial and industrial construction as Dallas expanded south.",
    "The City adopted a new comprehensive plan in February 2024 to guide future land use, transportation and urban design. Use this page to match machines to DeSoto work, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "Residential neighborhoods, highway commercial sites and industrial and distribution buildings all appear in DeSoto's mix. Larger pads call for excavators, wheel loaders and rollers, while commercial shells and warehouses bring telehandlers, boom lifts and forklifts.",
    "Grading here is closely managed. Before move-in on any new residential, commercial or industrial grading, or on redevelopment of an existing site, the City's Engineering Division reviews grading and drainage plans, an erosion control plan with perimeter control in place, the construction entrance and any traffic control plan.",
    "Right-of-way work comes with detailed conditions: sealed traffic control plans, mechanical compaction with test reports, daily street sweeping and temporary security fencing around open excavations at the end of each day. Plan compactors and fencing into the rental list.",
  ],
  featuredEquipment: [
    { slug: "excavator-rental", reason: "Pad grading, detention and utility work on residential and industrial sites." },
    { slug: "wheel-loader-rental", reason: "Stockpile handling and truck loading on larger graded pads." },
    { slug: "compactor-rental", reason: "Mechanical compaction of every excavation in City right-of-way, plus pads and subgrade." },
    { slug: "telehandler-rental", reason: "Material placement on commercial shells and residential framing." },
    { slug: "forklift-rental", reason: "Unloading and staging on paved commercial and distribution sites." },
    { slug: "skid-steer-rental", reason: "Cleanup behind excavation crews, sod and topsoil restoration, and daily street cleaning." },
  ],
  siteConsiderations: [
    {
      title: "Construction hours and Sunday heavy equipment",
      text: "City Building Inspections lists construction hours of 7 a.m. to 6 p.m. Monday through Friday, 8 a.m. to 6 p.m. Saturday and 9 a.m. to 5 p.m. Sunday, with no heavy equipment on Sundays without written consent. The grading permit cites Chapter 8, Section 8.402 for the same hours. Plan Sunday work for hand crews and quiet tasks.",
      sources: [sources.desotoBuilding, sources.desotoGradingPermit],
    },
    {
      title: "Grading permit requirements",
      text: "Before grading or excavation starts, Engineering reviews grading and drainage plans, an erosion control plan with perimeter control in place, construction entrance design and any traffic control plan. A tree survey approved by the Planning and Zoning Commission may be required. Streets, alleys and neighboring property must be kept free of mud and spoil.",
      sources: [sources.desotoGradingPermit],
    },
    {
      title: "ROW permit conditions",
      text: "A ROW permit must be approved before work starts, with plans and a traffic control plan sealed by a Texas professional engineer. Excavations in City right-of-way require mechanical compaction with test reports, streets must be swept at the end of each working day, and open excavations need temporary security fencing overnight. Contractors must notify residents in the construction area 24 hours ahead.",
      sources: [sources.desotoRowApplication, sources.desotoRow],
    },
    {
      title: "City line locates and 811",
      text: "The ROW application requires 48 hours' notice for City line locates of water and sewer and of signs and signals, with all locates complete before the project starts. The permit does not relieve the contractor of contacting the one-call system and other utility owners. Texas law requires notice at least 48 hours before excavating, excluding weekends and holidays.",
      sources: [sources.desotoRowApplication, sources.utilitiesCode251, sources.texas811],
    },
    {
      title: "Stormwater on larger sites",
      text: "ROW permits require erosion controls under NCTCOG stormwater practices. Sites disturbing one acre or more that discharge to surface waters generally also need TCEQ construction general permit coverage and a stormwater pollution prevention plan.",
      sources: [sources.desotoRowApplication, sources.tceqConstructionStormwater],
    },
    {
      title: "Clay soils and storms",
      text: "USDA's Houston Black description covers Blackland Prairie soils from north of Dallas to San Antonio, with very high shrink-swell. NWS Fort Worth notes spring and fall are the wettest seasons; open pads lose grading days after storms.",
      sources: [sources.usdaHoustonBlack, sources.nwsDfwClimate],
    },
  ],
  faqs: [
    { question: "Can I run heavy equipment on a Sunday in DeSoto?", answer: "Not without written consent. City Building Inspections lists Sunday hours of 9 a.m. to 5 p.m. with no heavy equipment unless approved. Weekday hours are 7 a.m. to 6 p.m. and Saturday hours are 8 a.m. to 6 p.m." },
    { question: "What does DeSoto require before grading starts?", answer: "Engineering reviews grading and drainage plans, an erosion control plan with perimeter control in place, the construction entrance and any traffic control plan before move-in. A tree survey may also be required." },
    { question: "What compaction is required in DeSoto right-of-way?", answer: "The ROW permit conditions require mechanical compaction of all excavation in City right-of-way, with compaction test reports submitted to the Construction Management Division." },
    { question: "How much notice does DeSoto need for City line locates?", answer: "The ROW application asks for 48 hours' notice for City water, sewer and sign or signal locates, with all locates complete before the project starts. You still need to contact the one-call system separately." },
  ],
  nearbyCities: ["grand-prairie", "mansfield", "cedar-hill", "lancaster", "duncanville", "waxahachie", "red-oak", "dallas"],
  heroImage: {
    src: "/images/locations/desoto-tx-construction-equipment-rental.webp",
    alt: "Excavator loading a dump truck and wheel loader on a graded pad, concrete tilt-wall panels behind",
  },
  guides: [sitePrepGuide, utilityLocatesGuideLink, telehandlerForkliftGuideLink],
};

export const grapevine: CityEntry = {
  name: "Grapevine",
  slug: "grapevine",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Grapevine is in the northeast corner of Tarrant County on State Highways 114 and 121, between Grapevine Lake and DFW International Airport.",
  metaDescription:
    "Construction equipment rentals in Grapevine, TX: mini excavators, compactors, lifts and telehandlers, plus the City's ROW rules, festival no-work weeks and airport limits.",
  localIntro: [
    "Grapevine sits on State Highways 114 and 121 in the northeast corner of Tarrant County, with small sections in Dallas and Denton counties. The Handbook of Texas places it on the edge of the Grapevine Prairie and the Eastern Cross Timbers, with Grapevine Lake extending north into Denton County and a sizable part of DFW International Airport inside the city limits.",
    "Hospitality, retail and a historic Main Street sit alongside older neighborhoods, so much of the work here is utility, infill and commercial building work around sites that are already busy. Use this page to match machines to Grapevine work, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "Utility and right-of-way work runs on a calendar unlike most DFW cities. The City's right-of-way notes stop work from noon Tuesday through Sunday during the weeks of Main Street Fest and GrapeFest, around Thanksgiving, and on most days between Dec. 22 and Jan. 1. Book mini excavators, compactors and traffic control around those blackout weeks, not through them.",
    "Under pavement, the City requires directional boring rather than open cuts unless approved in advance, and City water, wastewater, drainage and telecom lines in the project area have to be potholed at 100-foot intervals and at each crossing. Compact excavators and backfill compaction equipment do the open work at bore pits, service connections and potholes.",
    "Commercial and hospitality buildings near the airport and the lake bring boom lifts, telehandlers and scissor lifts. Because DFW Airport lies partly inside the city, tall equipment near the airport needs a Part 77 check before it goes up.",
  ],
  featuredEquipment: [
    { slug: "mini-excavator-rental", reason: "Bore pits, potholing City lines and service connections in established neighborhoods and along Main Street." },
    { slug: "compactor-rental", reason: "Backfill in 12-inch lifts to 95% Standard Proctor under the City's general notes." },
    { slug: "excavator-rental", reason: "Larger utility runs and site work on commercial and hospitality projects." },
    { slug: "boom-lift-rental", reason: "Exterior work on hotels, retail and office buildings around the SH 114/121 corridor." },
    { slug: "telehandler-rental", reason: "Placing materials on commercial and multifamily buildings where cranes aren't practical." },
    { slug: "skid-steer-rental", reason: "Cleanup, restoration and flatwork prep behind utility crews." },
  ],
  siteConsiderations: [
    {
      title: "Right-of-way permits",
      text: "A City permit is required for any work in Grapevine rights-of-way, public easements or other City property. Where City utilities lie inside TxDOT right-of-way, a City permit is required in addition to the TxDOT permit. Complete applications with compliant plans are usually issued within five working days.",
      sources: [sources.grapevineRowFaq],
    },
    {
      title: "Festival, holiday and weekend no-work days",
      text: "For right-of-way work, the City's permitting notes say no work on Saturdays without 48 hours' notice to the Chief Construction Inspector and none on Sundays. No work is done from noon Tuesday through the following Sunday in the weeks of Main Street Fest and GrapeFest, from the Wednesday before Thanksgiving through that weekend, or on Dec. 22–26, Dec. 30–31 and Jan. 1.",
      sources: [sources.grapevineRowNotes],
    },
    {
      title: "Working hours on public improvements",
      text: "The City's general construction notes describe a normal work week of 8 a.m. to 5 p.m., Monday through Friday. The construction inspector overtime policy allows work from 7 a.m. to 7 p.m. Monday through Saturday, with overtime inspection charges outside the normal week. No work is allowed on Sundays.",
      sources: [sources.grapevineGeneralNotes],
    },
    {
      title: "Potholing, boring and pavement",
      text: "Texas811 locates must be complete before work starts. City water, wastewater, drainage and telecom lines in the project area are potholed at 100-foot intervals and at each crossing, with the contractor supplying the potholing equipment. Directional boring is the required method under pavement, missiles are prohibited, and any pavement cut needs a call to the City first; plates are not allowed.",
      sources: [sources.grapevineRowNotes, sources.utilitiesCode251, sources.texas811],
    },
    {
      title: "Trenches, backfill, trees and floodplain fill",
      text: "Trenches deeper than 5 feet need trench safety plans prepared by a licensed professional engineer before excavation. Embedment and backfill are compacted in 12-inch lifts to 95% Standard Proctor, with density tests every 5 feet of depth and every 100 feet of trench. A tree preservation inspection is requested before work begins, and no filling in the floodplain is allowed without an executed fill agreement.",
      sources: [sources.grapevineGeneralNotes, sources.oshaTrenching],
    },
    {
      title: "Airport airspace",
      text: "FAA notice is required for construction or alteration more than 200 feet above ground, or that exceeds a 100:1 slope within 20,000 feet of a qualifying runway; temporary structures such as cranes are covered. File Form 7460-1 at least 45 days before work when it applies.",
      sources: [sources.tshaGrapevine, sources.faaPart77, sources.faaForm7460],
    },
  ],
  faqs: [
    { question: "Can I work in Grapevine right-of-way during GrapeFest?", answer: "No. The City's right-of-way notes stop work from noon Tuesday through the following Sunday in the weeks when Main Street Fest or GrapeFest is held. Plan deliveries and digging around those weeks." },
    { question: "Can I open-cut a Grapevine street for a utility line?", answer: "Generally not. Directional boring is the required method under pavement, open cuts need advance approval, and any pavement cut requires a call to the City first. Steel plates are not allowed." },
    { question: "Do I need to pothole City lines in Grapevine?", answer: "Yes. City water, wastewater, drainage and telecom lines in the project area are potholed at 100-foot intervals and at every crossing, and each service or lateral is uncovered where it crosses. The contractor provides the potholing equipment." },
    { question: "Is Saturday work allowed in Grapevine?", answer: "For right-of-way work, only with 48 hours' notice to the Chief Construction Inspector. The public-improvement overtime policy allows 7 a.m. to 7 p.m. Monday through Saturday, and there is no Sunday work." },
  ],
  nearbyCities: ["euless", "bedford", "irving", "flower-mound", "keller", "coppell", "southlake", "colleyville", "roanoke", "dallas"],
  heroImage: {
    src: "/images/locations/grapevine-tx-construction-equipment-rental.webp",
    alt: "Mini excavator trenching along a curb beside a plate compactor and cones on a tree-lined street in Grapevine, Texas",
  },
  guides: [utilityLocatesGuideLink, trenchSafetyGuideLink, rentalChecklistGuideLink],
};

export const bedford: CityEntry = {
  name: "Bedford",
  slug: "bedford",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Bedford is a compact, largely built-up city in northeast Tarrant County, bisected by State Highway 121 between Fort Worth and Grapevine.",
  metaDescription:
    "Construction equipment rentals in Bedford, TX: compact loaders, mini excavators, compactors and lifts for redevelopment and utility work, plus City grading and ROW rules.",
  localIntro: [
    "Bedford is in the northeast quadrant of Tarrant County, north of the West Fork of the Trinity River and bisected by State Highway 121. The Handbook of Texas traces its growth from about two square miles in the mid-1950s to just over ten, with a building boom from the late 1970s through the mid-1980s that brought an industrial park, shopping centers and thousands of homes.",
    "With a land area of about 10 square miles in the 2020 Census, much of the work now is on sites that already have neighbors: utility replacement, small commercial pads and rework of older buildings. Use this page to match machines to Bedford work, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "Small sites favor compact machines. Compact track loaders, mini excavators and plate compactors fit between existing buildings and parking lots, and Bedford's general construction notes require work to stay inside the designated area, with no encroachment onto neighboring lots without written approval from the owner and the City.",
    "Bedford treats grading strictly. Every soil-disturbing activity needs a grading permit, and the erosion controls in the stormwater plan must be installed and inspected by the City's Stormwater Inspector before construction starts. Silt fence, construction entrances and inlet protection go in before the first bucket of dirt moves.",
    "Right-of-way work comes with traffic rules. Lane closures on major thoroughfares are limited to after 8:30 a.m. and before 4 p.m. unless approved, and no closure may last more than four hours unless the permit allows it, so schedule excavators and compactors to finish within the closure window.",
  ],
  featuredEquipment: [
    { slug: "skid-steer-rental", reason: "Grading, base and cleanup on tight redevelopment pads and parking lots." },
    { slug: "mini-excavator-rental", reason: "Water and sewer service work and footings between existing buildings." },
    { slug: "compactor-rental", reason: "Fill under pavement in 6-inch lifts and ROW backfill to 95% Standard Proctor." },
    { slug: "scissor-lift-rental", reason: "Interior and storefront work when older retail and office buildings are reworked." },
    { slug: "boom-lift-rental", reason: "Facade, sign-band and roofline work on existing commercial buildings." },
    { slug: "generator-rental", reason: "Temporary power on redevelopment sites before permanent service is connected." },
  ],
  siteConsiderations: [
    {
      title: "Grading permit and stormwater controls",
      text: "Within Bedford, all soil-disturbing activities require a grading permit. Before the permit is issued, the contractor provides the TCEQ Construction Site Notice or Notice of Intent and a site-specific erosion control plan or SWPPP, and no grading starts until those controls are installed and inspected by the City's Stormwater Inspector.",
      sources: [sources.bedfordGeneralNotes, sources.bedfordPermits, sources.tceqConstructionStormwater],
    },
    {
      title: "Floodplain work and spoil disposal",
      text: "Activities inside a 100-year floodplain need a floodplain permit or a documented waiver from the local floodplain administrator before construction. Off-site disposal areas for spoil need written verification that they lie outside the FEMA 100-year floodplain, included with the SWPPP.",
      sources: [sources.bedfordGeneralNotes],
    },
    {
      title: "Right-of-way permits and lane closures",
      text: "Requests for a right-of-way permit are due at least ten working days before work, unless waived. Erosion controls and warning devices go in before work begins, lane closures on major thoroughfares run after 8:30 a.m. and before 4 p.m. unless approved, and closures may not last longer than four hours unless the permit says otherwise.",
      sources: [sources.bedfordRowOrdinance],
    },
    {
      title: "Notice, locates and Saturday work",
      text: "Bedford's general notes ask for at least 48 hours' notice to Public Works-Engineering before work begins in public right-of-way, and Texas811 and affected utilities must verify field locations before excavation, with locates kept current. Saturday work requires advance written notice to the Engineering Inspector, and work on City-observed holidays needs express approval.",
      sources: [sources.bedfordGeneralNotes, sources.utilitiesCode251, sources.texas811],
    },
    {
      title: "Compaction and trench safety",
      text: "Fill beneath pavement is compacted to 95% of Standard Proctor in lifts no thicker than 6 inches unless the geotechnical report says otherwise, and service-line backfill in right-of-way also reaches 95%. Water, sewer and storm work requires a trench safety plan submitted to the Engineering Inspector before the pre-construction meeting.",
      sources: [sources.bedfordGeneralNotes, sources.oshaTrenching],
    },
    {
      title: "Clay and storms",
      text: "USDA describes Houston Black, the signature Blackland Prairie soil found from north of Dallas to San Antonio, as very high in shrink-swell. NWS Fort Worth notes spring and fall are the wettest seasons, which is when open pads and trenches lose the most days.",
      sources: [sources.usdaHoustonBlack, sources.nwsDfwClimate],
    },
  ],
  faqs: [
    { question: "Do I need a grading permit for a small job in Bedford?", answer: "Bedford's general construction notes say all soil-disturbing activities within the City require a grading permit, with erosion controls installed and inspected by the City's Stormwater Inspector before construction." },
    { question: "How long can a lane be closed in Bedford?", answer: "No more than four hours unless the permit allows a different period. Closures on major thoroughfares are limited to after 8:30 a.m. and before 4 p.m. unless the City approves otherwise." },
    { question: "How far ahead should I apply for a Bedford ROW permit?", answer: "At least ten working days before the work starts, unless the City waives it. Give Public Works-Engineering at least 48 hours' notice before starting work in the right-of-way." },
    { question: "What compaction does Bedford require under pavement?", answer: "95% of Standard Proctor density in lifts no thicker than 6 inches, unless the approved geotechnical report recommends otherwise." },
  ],
  nearbyCities: ["euless", "north-richland-hills", "grapevine", "haltom-city", "hurst", "colleyville", "fort-worth", "dallas"],
  heroImage: {
    src: "/images/locations/bedford-tx-construction-equipment-rental.webp",
    alt: "Compact track loader spreading gravel base inside silt fence beside an older brick commercial building in Bedford, Texas",
  },
  guides: [sitePrepGuide, compactGuide, generatorGuideLink],
};

export const cedarHill: CityEntry = {
  name: "Cedar Hill",
  slug: "cedar-hill",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Cedar Hill is in the rolling hills of southwestern Dallas County on US 67, at the northern edge of the Balcones Escarpment beside Joe Pool Lake.",
  metaDescription:
    "Construction equipment rentals in Cedar Hill, TX: excavators, track loaders and compactors for hillside and residential work, plus City ROW conditions and site rules.",
  localIntro: [
    "Cedar Hill is on US Highway 67 in the rolling hills of southwestern Dallas County, two miles north of the Ellis County line. The City describes it as sitting at the northern edge of the Balcones Escarpment, where rugged limestone bluffs meet the soils of the Blackland Prairie, with the highest elevation in Dallas County.",
    "Joe Pool Lake, shared with Dallas, Grand Prairie, Mansfield and Midlothian, borders the city, and the City Council has set a goal of preserving 25% of land in Cedar Hill as open space. Use this page to match machines to Cedar Hill work, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "Terrain sets the equipment list. Lots near the escarpment can mean slopes, limestone and shallow rock instead of the deep clay found elsewhere in the county, so excavators sized for rock, compact track loaders for grip on slopes, and plans for spoil handling matter more than on flat prairie sites.",
    "Utility and right-of-way work often happens beside occupied homes. The City's permit conditions require restoring sod, sprinklers and property pins, sweeping streets daily and fencing excavations every night, which keeps skid steers and compactors on the list after the digging is done.",
    "Open space and preserves shape where sites sit. With large preserves and the lake nearby, expect erosion controls along creeks and slopes and plan staging so equipment stays off protected land.",
  ],
  featuredEquipment: [
    { slug: "excavator-rental", reason: "Cuts on sloped lots and utility work where limestone sits close to the surface." },
    { slug: "skid-steer-rental", reason: "Compact track loaders for grading on slopes, restoration and daily cleanup behind crews." },
    { slug: "mini-excavator-rental", reason: "Service connections and trenching beside occupied homes." },
    { slug: "compactor-rental", reason: "Mechanical compaction of every excavation in City right-of-way, with test reports." },
    { slug: "wheel-loader-rental", reason: "Moving rock and spoil and loading trucks on larger graded sites." },
    { slug: "trencher-rental", reason: "Long, narrow runs for irrigation and small utilities in softer soils." },
  ],
  siteConsiderations: [
    {
      title: "ROW work hours",
      text: "Cedar Hill's right-of-way permit conditions set hours of work from 7 a.m. to 4 p.m., Monday through Friday, with no work on holidays. Contractors must comply with the City's Right-of-Way Management Ordinance No. 2001-54.",
      sources: [sources.cedarHillPreCon],
    },
    {
      title: "City line locates",
      text: "ROW permits trigger City line locates, and the permit packet asks for 48 hours' notice. Contractors must confirm that City-owned facilities are located, marked and identified before starting and every 10 days during construction. Texas law separately requires one-call notice at least 48 hours before excavating, excluding weekends and holidays.",
      sources: [sources.cedarHillPreCon, sources.cedarHillForms, sources.utilitiesCode251, sources.texas811],
    },
    {
      title: "Traffic control and street cuts",
      text: "ROW plans must include a traffic control plan signed and sealed by a licensed Texas professional engineer, and work areas follow MUTCD traffic control. The City's pre-construction packet states that open cutting of public streets is prohibited.",
      sources: [sources.cedarHillPreCon],
    },
    {
      title: "Compaction, fencing and cleanup",
      text: "All excavation within City right-of-way requires mechanical compaction, with compaction test reports turned in to Public Works. At the end of each work day the contractor puts a temporary security fence around every excavation, sweeps the street, and keeps cleanup within 5 feet behind the excavation crew.",
      sources: [sources.cedarHillPreCon],
    },
    {
      title: "Erosion control and restoration",
      text: "Contractors install and maintain erosion controls under the City's stormwater specifications and NCTCOG practices. Disturbed areas get 4 inches of topsoil with erosion matting and seed or hydromulch, sodded yards are re-sodded, and sprinklers and property pins are restored. Sites disturbing an acre or more generally also need TCEQ construction stormwater coverage.",
      sources: [sources.cedarHillPreCon, sources.tceqConstructionStormwater],
    },
    {
      title: "Escarpment terrain and storms",
      text: "The City notes limestone bluffs bordering Blackland Prairie soils, which USDA describes as very high in shrink-swell. NWS Fort Worth notes spring and fall are the wettest seasons; slopes and creek crossings need erosion controls in place before storms.",
      sources: [sources.cedarHillNature, sources.usdaHoustonBlack, sources.nwsDfwClimate],
    },
  ],
  faqs: [
    { question: "What are ROW work hours in Cedar Hill?", answer: "The City's right-of-way permit conditions allow work from 7 a.m. to 4 p.m., Monday through Friday, with no work on holidays." },
    { question: "Can I open-cut a street in Cedar Hill?", answer: "The City's pre-construction packet says open cutting of public streets is prohibited. Plan to bore under pavement and confirm the method with Public Works." },
    { question: "What has to happen at the end of each day on a Cedar Hill ROW job?", answer: "Sweep the street, keep cleanup close behind the excavation crew, and put a temporary security fence around every open excavation with the contractor's contact information posted." },
    { question: "Why does terrain matter for equipment in Cedar Hill?", answer: "The City sits at the northern edge of the Balcones Escarpment, with limestone bluffs and the highest elevation in Dallas County. Slopes and rock can call for tracked loaders and excavators sized for harder digging." },
  ],
  nearbyCities: ["desoto", "grand-prairie", "mansfield", "lancaster", "duncanville", "waxahachie", "midlothian", "red-oak", "dallas"],
  heroImage: {
    src: "/images/locations/cedar-hill-tx-construction-equipment-rental.webp",
    alt: "Excavator cutting limestone and clay on a hillside lot beside a compact track loader in wooded hills in Cedar Hill, Texas",
  },
  guides: [excavatorSizeGuide, sitePrepGuide, trenchSafetyGuideLink],
};

export const burleson: CityEntry = {
  name: "Burleson",
  slug: "burleson",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Burleson is on Interstate 35W fourteen miles south of Fort Worth, in northern Johnson and southern Tarrant counties.",
  metaDescription:
    "Construction equipment rentals in Burleson, TX: excavators, trenchers, rollers and loaders for subdivision and corridor growth, plus City ROW, grading and floodplain rules.",
  localIntro: [
    "Burleson is on Interstate 35W, US 81 and State Highway 174, fourteen miles south of Fort Worth in northern Johnson and southern Tarrant counties, with Shannon and Village creeks running through it. The Handbook of Texas describes its turn from farm town to Fort Worth suburb after 1950.",
    "New ground on the west side is a big part of today's work. The City describes Chisholm Summit, its first master-planned community, as expected to hold about 3,066 homes at build-out, with roads, sewer and lift stations built by the developer and direct access to Chisholm Trail Parkway. Use this page to match machines to Burleson work, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "Master-planned and subdivision work runs in phases: clearing and mass grading, then water, sewer and storm lines, then street subgrade and paving, then houses. Excavators, trenchers, rollers and wheel loaders carry the early phases, and telehandlers and skid steers take over as homes go up.",
    "Utility service on the west side is split among providers. The City notes Chisholm Summit's water comes from Johnson County Special Utility District, sewer from the City and electricity from United Cooperative, so locates and coordination involve more than one owner.",
    "Grading and floodplain paperwork comes first. Development Engineering publishes an Early Grading Notification, a Floodplain Development Permit, a letter of permission for grading or concentrating flow onto a neighbor, and separate SWPPP checklists for large and small sites.",
  ],
  featuredEquipment: [
    { slug: "excavator-rental", reason: "Mass grading, detention and sewer and water lines on new subdivision phases." },
    { slug: "trencher-rental", reason: "Long, shallow runs for conduit and irrigation across new phases." },
    { slug: "compactor-rental", reason: "Street subgrade, building pads and trench backfill on prairie clay." },
    { slug: "wheel-loader-rental", reason: "Stockpiles, pipe bedding and truck loading on large graded sites." },
    { slug: "skid-steer-rental", reason: "Lot grading, flatwork prep and right-of-way restoration." },
    { slug: "telehandler-rental", reason: "Framing, roofing and masonry materials once homes and commercial buildings go vertical." },
  ],
  siteConsiderations: [
    {
      title: "ROW permits and locate requests",
      text: "A right-of-way permit is required to disturb, excavate, block or place materials in a City road, right-of-way or easement. The City's online application doubles as a locate request, and contractors must call the ROW Inspector at least 48 hours before construction begins.",
      sources: [sources.burlesonRow, sources.burlesonRowApplication],
    },
    {
      title: "Construction hours near homes",
      text: "Burleson's noise ordinance prohibits construction noise within 300 feet of an occupied home before 7 a.m. or after 8 p.m. Monday through Friday, and before 9 a.m. or after 8 p.m. on Saturday and Sunday, unless the city manager or a designee authorizes other hours for a site-specific need.",
      sources: [sources.burlesonNoise],
    },
    {
      title: "No street cuts; restore what you disturb",
      text: "The application's special conditions state that street cuts are not permitted. Contractors are liable for damage to public infrastructure, including sidewalks and ramps, and must restore grass, driveways, fences and other amenities to as good or better condition. Lane closures need a site-specific traffic control plan with the application.",
      sources: [sources.burlesonRowApplication],
    },
    {
      title: "Grading, floodplain and stormwater forms",
      text: "Development Engineering publishes an Early Grading Notification, a Floodplain Development Permit, a Letter of Permission for Grading or Concentration of Flow, a Storm Water Management Site Plan checklist and SWPPP checklists for large and small sites. Sites disturbing an acre or more generally also need TCEQ construction general permit coverage.",
      sources: [sources.burlesonForms, sources.tceqConstructionStormwater],
    },
    {
      title: "TxDOT corridors",
      text: "Work along state highways such as I-35W involves TxDOT. The City's Development Engineering forms page links TxDOT business forms and a TxDOT utility permit questionnaire.",
      sources: [sources.burlesonForms, sources.tshaBurleson],
    },
    {
      title: "Call 811 before digging",
      text: "Texas law requires one-call notice at least 48 hours before excavating, excluding weekends and holidays, in addition to the City's own locate request.",
      sources: [sources.utilitiesCode251, sources.texas811],
    },
    {
      title: "Trenches on new phases",
      text: "Sewer and storm lines on subdivision phases often run deep. OSHA requires a protective system for trenches 5 feet deep or more unless they are entirely in stable rock, with spoil kept at least 2 feet from the edge and daily competent-person inspections.",
      sources: [sources.oshaTrenching],
    },
  ],
  faqs: [
    { question: "Do I need a permit to work in a Burleson easement?", answer: "Yes. The City requires a right-of-way permit to disturb, excavate, block or place materials in a City road, right-of-way or easement. The same application serves as the locate request." },
    { question: "Are street cuts allowed in Burleson?", answer: "The ROW application's special conditions say street cuts are not permitted. Plan to bore under pavement and restore anything disturbed." },
    { question: "What forms come before grading in Burleson?", answer: "Development Engineering lists an Early Grading Notification, a Floodplain Development Permit where it applies, a letter of permission for grading or concentrating flow onto neighboring property, and SWPPP checklists for large and small sites." },
    { question: "What equipment fits a new Burleson subdivision?", answer: "Excavators, trenchers, rollers and wheel loaders for grading and utilities, then telehandlers and skid steers as houses go up. Share phase size, soil report and access with the provider." },
  ],
  nearbyCities: ["mansfield", "cleburne", "benbrook", "fort-worth", "forest-hill", "dallas"],
  heroImage: {
    src: "/images/locations/burleson-tx-construction-equipment-rental.webp",
    alt: "Excavator setting sewer pipe in a trench box beside a smooth-drum roller on a new subdivision street in Burleson, Texas",
  },
  guides: [sitePrepGuide, trenchSafetyGuideLink, utilityLocatesGuideLink],
};

export const rockwall: CityEntry = {
  name: "Rockwall",
  slug: "rockwall",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Rockwall is the county seat of Rockwall County, at State Highways 66 and 205 on the eastern shore of Lake Ray Hubbard.",
  metaDescription:
    "Construction equipment rentals in Rockwall, TX: rollers, loaders, excavators and lifts for lakeside and growth-area work, plus City work hours, fill permits and takeline rules.",
  localIntro: [
    "Rockwall is the county seat of Rockwall County, at the intersection of State Highways 66 and 205 near the shores of Lake Ray Hubbard. The Handbook of Texas notes that growth sped up in the 1970s and 1980s, driven by jobs in Dallas and the construction of Lake Ray Hubbard.",
    "Lakefront lots, residential subdivisions and commercial sites all bring equipment rentals here. Use this page to match machines to Rockwall work, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "Rockwall manages dirt closely. Bringing in fill requires a Fill Material Request with an engineer's grading plan, staked limits, silt fence and compaction to 95% density with a sheepsfoot roller in 8- to 12-inch lifts, verified by a certified lab. Padfoot rollers, loaders and skid steers are the core of most fill jobs here.",
    "Work hours cover more than the noise of digging. The City's construction-hours ordinance includes maintenance, servicing and fueling of equipment and the delivery of materials and equipment, so rental drop-offs and refueling have to land inside the same window as the work.",
    "Along the lake, the City's Takeline Overlay governs development of property along the Lake Ray Hubbard shoreline. Seawalls, docks and other improvements there need a takeline lease and separate permits before equipment arrives.",
  ],
  featuredEquipment: [
    { slug: "compactor-rental", reason: "Sheepsfoot or padfoot rollers for fill placed in 8- to 12-inch lifts to 95% density." },
    { slug: "skid-steer-rental", reason: "Spreading fill, building stockpile slopes and finish grading on residential lots." },
    { slug: "wheel-loader-rental", reason: "Moving stockpiles and loading trucks on larger fill and grading jobs." },
    { slug: "excavator-rental", reason: "Utilities, detention and site grading on new subdivisions and commercial pads." },
    { slug: "telehandler-rental", reason: "Framing and roofing materials on homes and commercial buildings." },
    { slug: "boom-lift-rental", reason: "Exterior work on commercial buildings and lakeside structures." },
  ],
  siteConsiderations: [
    {
      title: "Construction hours, deliveries and fueling",
      text: "Ordinance 05-45 limits construction and construction-related activity to 7 a.m.–7 p.m. Monday through Friday and 8 a.m.–7 p.m. Saturday, with no Sunday construction. The limit covers maintenance, servicing and fueling of construction equipment and the delivery of materials and equipment. The City requires a posted hours sign on commercial and residential development sites and may issue stop-work orders or citations.",
      sources: [sources.rockwallConstructionNotes],
    },
    {
      title: "Saturday and after-hours inspections",
      text: "Saturday Engineering inspections must be requested in writing by noon on the Thursday before, using the City's Saturday request form, and before- or after-hours inspections are billed to the contractor. Build those deadlines into delivery plans for weekend work.",
      sources: [sources.rockwallConstructionNotes, sources.rockwallEngineering],
    },
    {
      title: "Fill material permits",
      text: "Permanent fill needs an engineer's grading plan showing existing and proposed topography, creeks, floodplains and trees; limits staked in the field; silt fence around the fill; and no fill in drainage ways, floodplains or wetlands. Slopes are limited to 3:1, grass must be established within 21 days, and contractors delivering material must sign the permit and carry a copy.",
      sources: [sources.rockwallFill],
    },
    {
      title: "Temporary stockpiles",
      text: "A temporary stockpile may stay up to six months and needs a dimension control plan and a grading or removal schedule approved before it goes in. Material may not be spread without City approval, and if it becomes permanent fill it is respread and compacted to the same standard.",
      sources: [sources.rockwallFill],
    },
    {
      title: "Lake Ray Hubbard takeline",
      text: "The Takeline Overlay district governs development along the Lake Ray Hubbard shoreline. Property owners need a takeline lease from Building Inspections before applying for permits, and a seawall permit from Engineering, with a sealed structural design, comes before any boat-related structure.",
      sources: [sources.rockwallTakeline, sources.tshaRockwall],
    },
    {
      title: "ROW permits and 811",
      text: "Engineering permits for work in City right-of-way are filed through the City's online portal, one permit per work address, with plans uploaded; work in TxDOT right-of-way also needs TxDOT documents. Texas law requires one-call notice at least 48 hours before excavating, excluding weekends and holidays.",
      sources: [sources.rockwallEngineering, sources.utilitiesCode251, sources.texas811],
    },
  ],
  faqs: [
    { question: "What are construction hours in Rockwall?", answer: "7 a.m. to 7 p.m. Monday through Friday and 8 a.m. to 7 p.m. Saturday, with no Sunday construction under Ordinance 05-45. The hours also apply to equipment fueling and servicing and to deliveries." },
    { question: "Do I need a permit to bring fill dirt to a Rockwall lot?", answer: "Yes. Rockwall's Fill Material Request requires an engineer's grading plan, staked limits, silt fence, 3:1 maximum slopes and compaction to 95% density in 8- to 12-inch lifts. Haulers must sign the permit and carry a copy." },
    { question: "Can I deliver a rental on Saturday in Rockwall?", answer: "Deliveries fall under the same hours as the work: 8 a.m. to 7 p.m. on Saturday. If the job needs a City Engineering inspection that day, request it in writing by noon Thursday." },
    { question: "What do I need before building a seawall on Lake Ray Hubbard in Rockwall?", answer: "A takeline lease from Building Inspections, then a seawall permit from the Engineering Department with a sealed structural design before any boat-related structure is permitted." },
  ],
  nearbyCities: ["rowlett", "garland", "wylie", "greenville", "forney", "terrell", "royse-city", "dallas"],
  heroImage: {
    src: "/images/locations/rockwall-tx-construction-equipment-rental.webp",
    alt: "Padfoot roller and skid steer compacting a fenced fill pad on a lakeside lot in Rockwall, Texas",
  },
  guides: [sitePrepGuide, compactGuide, generatorGuideLink],
};

export const littleElm: CityEntry = {
  name: "Little Elm",
  slug: "little-elm",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Little Elm is on Farm Road 720 and an arm of Lewisville Lake in east central Denton County.",
  metaDescription:
    "Construction equipment rentals in Little Elm, TX: excavators, compactors and loaders for lake-area growth, plus Town ROW permits, locates and stormwater rules.",
  localIntro: [
    "Little Elm sits on Farm Road 720 and an arm of Lewisville Lake in extreme east central Denton County. The Handbook of Texas traces it from a creek-side settlement in the 1840s through incorporation in the 1970s, with growth tied to lake access and road links toward Denton and Dallas.",
    "Much of the work here is new residential and commercial building on land that drains toward the lake, plus utility and street work that touches Town right-of-way. Use this page to match machines to Little Elm work, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "Right-of-way and easement work needs a Town permit before anything starts. Engineering typically processes complete applications in about 10 business days, and Town water and sewer lines in the work area have to be located by calling the Town at least 48 hours before construction, in addition to Texas811 notice under state law.",
    "Stormwater rules kick in early on larger sites. The Town's Engineering Design Standards require a sealed drainage plan when land disturbance is 1 acre or more, or less than an acre as part of a larger common plan. Graders, excavators and silt-fence installs often land before the first lift of fill.",
    "Subdivision and commercial pads favor excavators, trenchers, rollers and wheel loaders for earthwork, then compact track loaders and telehandlers as buildings go up. Share soil reports, pad size and lake or floodplain adjacency when you request equipment.",
  ],
  featuredEquipment: [
    { slug: "excavator-rental", reason: "Utilities, detention and site grading on new residential and commercial pads near the lake." },
    { slug: "compactor-rental", reason: "Trench backfill and pad compaction once lift thickness and density are set in the plans." },
    { slug: "skid-steer-rental", reason: "Fine grading, spreading and cleanup on tight lots and behind utility crews." },
    { slug: "wheel-loader-rental", reason: "Moving stockpiles and loading trucks on larger subdivision and commercial sites." },
    { slug: "trencher-rental", reason: "Long, narrow utility and irrigation runs once locates are complete." },
    { slug: "telehandler-rental", reason: "Framing and roofing materials as houses and commercial buildings rise." },
  ],
  siteConsiderations: [
    {
      title: "Right-of-way permits",
      text: "The Town requires a right-of-way permit before any construction in the right-of-way or easements. Applications go through MyGov or by email to Engineering with signed plans. Complete applications are typically processed within 10 business days.",
      sources: [sources.littleElmRow],
    },
    {
      title: "Town utility locates",
      text: "Before work in the right-of-way, existing utilities must be located. For Town water and sewer lines, call 214-618-3102 at least 48 hours before construction starts. State law still requires Texas811 notice at least 48 hours before excavating, excluding weekends and holidays.",
      sources: [sources.littleElmRow, sources.utilitiesCode251, sources.texas811],
    },
    {
      title: "Stormwater and drainage plans",
      text: "Storm drainage plans sealed by a Texas licensed professional engineer are required for land-disturbing activity or platting of 1.0 acre or more, and for smaller disturbances that are part of a common plan of 1.0 acre or more. Incomplete submittals are rejected without further review.",
      sources: [sources.littleElmEds],
    },
    {
      title: "Grading plans",
      text: "The Engineering Design Standards require grading plans for land disturbance activities, showing existing and proposed conditions. Pair grading with erosion controls before dirt moves.",
      sources: [sources.littleElmEds],
    },
    {
      title: "Development permitting",
      text: "The Town's Development Handbook routes zoning, civil and building permits through MyGov. Development Services counters are open Monday–Thursday 7:30 a.m.–5:30 p.m. and Friday 7:30–11:30 a.m.",
      sources: [sources.littleElmHandbook],
    },
    {
      title: "Climate and clay soils",
      text: "NWS Fort Worth notes July and August highs often in the 90s and above 100, with spring and fall the wettest seasons. USDA describes Houston Black and similar Blackland Prairie clays as sticky when wet with very high shrink-swell, so tracked machines and padfoot compaction are common asks on wet pads.",
      sources: [sources.nwsDfwClimate, sources.usdaHoustonBlack],
    },
  ],
  faqs: [
    { question: "Do I need a permit to dig in a Little Elm street or easement?", answer: "Yes. The Town requires a right-of-way permit before construction in the right-of-way or easements. Complete applications are typically processed within 10 business days." },
    { question: "How do I get Little Elm water and sewer lines marked?", answer: "Call the Town at 214-618-3102 at least 48 hours before starting right-of-way work, and file Texas811 notice as required by state law." },
    { question: "When does Little Elm require a sealed drainage plan?", answer: "When land disturbance or platting is 1.0 acre or more, or when a smaller disturbance is part of a common plan of 1.0 acre or more. Plans must be sealed by a Texas licensed professional engineer." },
    { question: "What equipment fits a new Little Elm subdivision pad?", answer: "Excavators, trenchers, rollers and wheel loaders for grading and utilities, then skid steers and telehandlers as buildings go up. Share phase size, soil report and lake or floodplain adjacency with the provider." },
  ],
  nearbyCities: ["lewisville", "frisco", "the-colony", "denton", "prosper", "dallas"],
  heroImage: {
    src: "/images/locations/little-elm-tx-construction-equipment-rental.webp",
    alt: "Excavator and smooth-drum roller grading a suburban building pad near a tree line in Little Elm, Texas",
  },
  guides: [sitePrepGuide, trenchSafetyGuideLink, compactionGuideLink],
};

export const haltomCity: CityEntry = {
  name: "Haltom City",
  slug: "haltom-city",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Haltom City is on U.S. Highway 377 about four miles northeast of Fort Worth in central Tarrant County.",
  metaDescription:
    "Construction equipment rentals in Haltom City, TX: compact excavators, compactors and lifts for infill and utility work, plus City ROW utility permit rules.",
  localIntro: [
    "Haltom City lies on U.S. Highway 377 about four miles northeast of Fort Worth in central Tarrant County. The Handbook of Texas notes rapid postwar growth and a long manufacturing base, from sheet metal and plastics to a denser mix of commercial and residential corridors today.",
    "Much of the rental work is utility replacement, small commercial pads and rework of older buildings between established streets. Use this page to match machines to Haltom City work, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "Utility construction in City right-of-way runs through a Public Works permit that asks for engineering plans, an aerial of the project limits, restoration details and a work schedule. A $5,000 surety bond and certificate of insurance are part of the request.",
    "Haltom City is not connected to a one-call service for its own public utilities. After the permit is approved, no digging or boring may start until the contractor contacts both 811 and the Public Works Dispatcher at least 48 hours ahead; permit approval includes marking of City public utilities.",
    "Tight corridors favor mini excavators, compactors and skid steers. Boom and scissor lifts show up on commercial facade and interior work along the US 377 corridor. Share street width, bore versus open-cut plans and inspection timing when you request machines.",
  ],
  featuredEquipment: [
    { slug: "mini-excavator-rental", reason: "Service connections, bore pits and tight utility work between existing streets and buildings." },
    { slug: "compactor-rental", reason: "Trench backfill and pavement restoration after utility cuts." },
    { slug: "skid-steer-rental", reason: "Cleanup, base and grading on small commercial and residential pads." },
    { slug: "excavator-rental", reason: "Larger utility runs and site work where a compact machine is not enough." },
    { slug: "boom-lift-rental", reason: "Facade and exterior work on commercial buildings along established corridors." },
    { slug: "scissor-lift-rental", reason: "Interior and storefront work when older buildings are reworked." },
  ],
  siteConsiderations: [
    {
      title: "Utility construction permit in the right-of-way",
      text: "Public Works requires a Utility Construction Permit for right-of-way utility work. Incomplete requests delay approval. Required items include a $5,000 surety bond, certificate of insurance, proposed engineering plans, an aerial of the project limits, restoration details and a schedule.",
      sources: [sources.haltomRowPermit],
    },
    {
      title: "48-hour notice to 811 and Public Works",
      text: "After the City approves the permit, no construction, digging or boring may begin until the contractor has contacted both 811 and the Public Works Dispatcher (dispatch@haltomcitytx.com / 817-834-9036) 48 hours before start. The Dispatcher must also be contacted 48 hours before work that needs a Public Works Construction Inspector, such as tapping a public main or cutting a roadway.",
      sources: [sources.haltomRowPermit, sources.utilitiesCode251, sources.texas811],
    },
    {
      title: "City utility marking",
      text: "Haltom City is not connected with a one-call service. Approval of the utility construction permit includes marking of the City's public utilities. Keep the 811 ticket reference on the permit form when available.",
      sources: [sources.haltomRowPermit],
    },
    {
      title: "Adjacent notice and site controls",
      text: "Before work begins, other utility providers in the area must be notified, occupants of property adjacent to the work must be notified, and a 3-foot by 3-foot information sign, traffic barricades and arrow boards must be in place. Erosion control measures must be on site, and the contractor must keep general notes, approved permits and plans on site.",
      sources: [sources.haltomRowPermit],
    },
    {
      title: "Standards and ordinance",
      text: "All construction under the permit must follow City Standard Details and Specifications and Ordinance No. O-2000-054-16, as amended.",
      sources: [sources.haltomRowPermit],
    },
    {
      title: "Climate",
      text: "NWS Fort Worth describes DFW summers with highs often in the 90s and above 100, and spring and fall as the wettest seasons. Plan deliveries and compaction around wet clay and heat the same way you would elsewhere in Tarrant County.",
      sources: [sources.nwsDfwClimate],
    },
  ],
  faqs: [
    { question: "Can I dig in a Haltom City street as soon as the ROW permit is approved?", answer: "No. After approval, you still must contact both 811 and the Public Works Dispatcher 48 hours before any digging or boring starts." },
    { question: "Does Haltom City mark its own utilities through 811?", answer: "No. The City is not connected with a one-call service; permit approval includes marking of City public utilities, and you still file 811 for other operators." },
    { question: "What bond does Haltom City require for a utility construction permit?", answer: "A $5,000 surety bond and a certificate of insurance must be provided for review with the permit request." },
    { question: "What equipment fits Haltom City utility work?", answer: "Mini excavators, compactors and skid steers for service work and restoration in established streets; larger excavators when the run outgrows a compact machine. Share bore plans, street width and inspection timing with the provider." },
  ],
  nearbyCities: ["north-richland-hills", "bedford", "euless", "hurst", "fort-worth", "saginaw", "dallas"],
  heroImage: {
    src: "/images/locations/haltom-city-tx-construction-equipment-rental.webp",
    alt: "Mini excavator and plate compactor working in a coned utility cut on an established street in Haltom City, Texas",
  },
  guides: [utilityLocatesGuideLink, trenchSafetyGuideLink, compactionGuideLink],
};

export const keller: CityEntry = {
  name: "Keller",
  slug: "keller",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Keller is on U.S. Highway 377 about fifteen miles north of Fort Worth in northeast Tarrant County.",
  metaDescription:
    "Construction equipment rentals in Keller, TX: excavators, compactors and lifts for residential and commercial work, plus City construction hours and ROW rules.",
  localIntro: [
    "Keller sits on U.S. Highway 377 about fifteen miles north of Fort Worth in northeast Tarrant County. The Handbook of Texas places it in the Eastern Cross Timbers, with open prairie to the west, and traces the town from a Texas and Pacific Railway stop in the 1880s.",
    "Today's work mixes residential building, commercial pads and right-of-way repairs in a largely built-up suburb. Use this page to match machines to Keller work, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "Construction hours are early and broad. The City prohibits construction activity in residential and nonresidential districts—except inside work in an enclosed building in a nonresidential district—outside 6 a.m. to 7 p.m. Monday through Friday and 8 a.m. to 6 p.m. Saturday and Sunday, unless a permit covers urgent public-safety work.",
    "Dirt work is tightly controlled. Building Services notes that tree removal and grading not completed with a building permit need their own permits, and a right-of-way permit is required for work in the public right-of-way from the curb through the sidewalk.",
    "Loading next to residential development is limited to 6 a.m. to 10 p.m. daily, so schedule rental deliveries inside that window. Compact excavators, rollers and lifts cover most residential and small commercial jobs here.",
  ],
  featuredEquipment: [
    { slug: "excavator-rental", reason: "Site grading, utilities and detention on residential and commercial pads." },
    { slug: "mini-excavator-rental", reason: "Service lines, footings and tight lots between existing homes." },
    { slug: "compactor-rental", reason: "Pad and trench compaction once lift thickness is set in the plans." },
    { slug: "skid-steer-rental", reason: "Fine grading, base and cleanup on residential lots." },
    { slug: "telehandler-rental", reason: "Framing and roofing materials on houses and small commercial buildings." },
    { slug: "boom-lift-rental", reason: "Exterior work on commercial buildings along US 377 and local arterials." },
  ],
  siteConsiderations: [
    {
      title: "Allowable construction hours",
      text: "Construction activity in residential and nonresidential districts, excluding inside work done in an enclosed building in a nonresidential district, is limited to 6 a.m.–7 p.m. Monday through Friday and 8 a.m.–6 p.m. Saturday and Sunday, except for urgent necessity in the interest of public safety with a permit.",
      sources: [sources.kellerHours],
    },
    {
      title: "Loading area hours",
      text: "Loading areas adjacent to residential development or zoning districts may load and unload only between 6 a.m. and 10 p.m. daily. Plan equipment deliveries inside that window.",
      sources: [sources.kellerHours],
    },
    {
      title: "Right-of-way permits",
      text: "A right-of-way permit is required for any work in the public right-of-way, typically from the curb up to and including the sidewalk.",
      sources: [sources.kellerFaq],
    },
    {
      title: "Grading and tree removal permits",
      text: "Building Services lists tree removal and grading that are not completed with a building permit among the work that needs a separate permit before it starts.",
      sources: [sources.kellerFaq],
    },
    {
      title: "Utility notice before excavating",
      text: "Texas law requires excavators to give notice through Texas811 at least 48 hours before digging, excluding weekends and holidays. Confirm City utility marks and any separate ROW conditions on the permit.",
      sources: [sources.utilitiesCode251, sources.texas811],
    },
    {
      title: "Climate",
      text: "NWS Fort Worth notes summer highs often in the 90s and above 100, with spring and fall the wettest seasons. Eastern Cross Timbers soils and wet spells both affect traction and compaction scheduling.",
      sources: [sources.nwsDfwClimate, sources.tshaKeller],
    },
  ],
  faqs: [
    { question: "What are construction hours in Keller?", answer: "6 a.m. to 7 p.m. Monday through Friday and 8 a.m. to 6 p.m. Saturday and Sunday for outdoor construction activity, unless a permit covers urgent public-safety work. Inside work in an enclosed nonresidential building is treated separately." },
    { question: "When can I deliver a rental next to homes in Keller?", answer: "Loading areas adjacent to residential development or zoning are limited to 6 a.m. to 10 p.m. daily." },
    { question: "Do I need a permit to work in a Keller sidewalk or parkway?", answer: "Yes. A right-of-way permit is required for work in the public right-of-way, typically from the curb through the sidewalk." },
    { question: "Do I need a separate permit for grading in Keller?", answer: "Tree removal and grading that are not completed with a building permit need their own permits before work starts." },
  ],
  nearbyCities: ["north-richland-hills", "grapevine", "flower-mound", "southlake", "fort-worth", "saginaw", "dallas"],
  heroImage: {
    src: "/images/locations/keller-tx-construction-equipment-rental.webp",
    alt: "Compact track loader and mini excavator fine-grading a residential lot behind orange fencing in Keller, Texas",
  },
  guides: [sitePrepGuide, compactionGuideLink, rentalChecklistGuideLink],
};

export const theColony: CityEntry = {
  name: "The Colony",
  slug: "the-colony",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "The Colony sits by Lake Lewisville near State Highway 121 and Farm Road 423 in southeastern Denton County.",
  metaDescription:
    "Construction equipment rentals in The Colony, TX: excavators, rollers and lifts for lake-area growth, plus grading, SWPPP and ROW rules.",
  localIntro: [
    "The Colony sits by Lake Lewisville near the intersection of State Highway 121 and Farm Road 423 in southeastern Denton County. The Handbook of Texas notes its name from Peters' colony and its start as a Fox and Jacobs housing development in the 1970s that incorporated later that decade.",
    "Growth still means grading, utilities and commercial pads, much of it near the lake and along the SH 121 and FM 423 corridors. Use this page to match machines to The Colony work, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "Any ground disturbance needs a City Grading and Storm Water Pollution Control Permit before dirt moves. The Engineering Design Manual also requires a separate grading permit for grading-only work and for early grading before final construction plans are approved, with plans and a tree survey.",
    "Work in public right-of-way, public property or easements needs City Engineer approval. Non-franchised users need a Council-approved license, encroachment or landscape agreement. Driveways on FM 423/Main Street and SH 121 also need TxDOT approval after the City accepts the design.",
    "Construction equipment that annoys neighbors is restricted overnight. Ordinance 2014-2053 treats loud construction equipment between 10 p.m. and 7 a.m. as a noise nuisance unless City Council grants a special exception.",
  ],
  featuredEquipment: [
    { slug: "excavator-rental", reason: "Utilities, detention and site grading on residential and commercial pads." },
    { slug: "compactor-rental", reason: "Pad and trench compaction after grading permits and SWPPP controls are in place." },
    { slug: "wheel-loader-rental", reason: "Moving stockpiles and loading trucks on larger graded sites." },
    { slug: "skid-steer-rental", reason: "Fine grading and cleanup on lots and commercial pads." },
    { slug: "telehandler-rental", reason: "Material placement as houses and commercial buildings go up." },
    { slug: "boom-lift-rental", reason: "Exterior work on commercial buildings along SH 121 and FM 423." },
  ],
  siteConsiderations: [
    {
      title: "Grading and stormwater control permit",
      text: "A City Grading and Storm Water Pollution Control Permit is required before any grading or ground disturbance inside the City limits. There is no unauthorized dumping or grading; earth-disturbing work needs the permit first.",
      sources: [sources.theColonyEdm],
    },
    {
      title: "Early grading and floodplain permits",
      text: "A grading permit is required for grading-only projects and for early grading before final construction plans are approved, with seven sets of plans including a tree survey. A floodplain development permit is required for work in the fully developed 100-year floodplain; any required Corps Section 10 or 404 permit must be approved before construction begins.",
      sources: [sources.theColonyEdm],
    },
    {
      title: "SWPPP booklets before work starts",
      text: "Where TCEQ acreage rules require a SWPPP, the contractor submits two completed bound SWPPP booklets. No work may start until the City approves the plan. The Primary Operator site notice must be posted in laminate on site, and proof of a filed NOI is included when TCEQ requires it.",
      sources: [sources.theColonyEdm, sources.tceqConstructionStormwater],
    },
    {
      title: "Right-of-way and state highways",
      text: "Work on public property, right-of-way or easements needs City Engineer approval with plans. Driveways on FM 423/Main Street and SH 121 must meet City criteria and TxDOT approval; after the City accepts the design, the City Engineer submits the TxDOT permit application.",
      sources: [sources.theColonyEdm],
    },
    {
      title: "Construction equipment noise",
      text: "Ordinance 2014-2053 declares the use of construction equipment that annoys persons of ordinary sensibilities, particularly between 10 p.m. and 7 a.m., to be a noise nuisance, unless City Council grants a special exception. Separate construction-hour rules in the Code may also apply; confirm current hours with the City before scheduling night work.",
      sources: [sources.theColonyNoise],
    },
    {
      title: "Building pad drainage",
      text: "Finished floor must be at least one foot above top of curb or edge of asphalt, or at a 1.0% slope from the street to the building, whichever is higher. Ground next to pads must slope away at least 2% in paved areas and 5% in landscaped areas, and no public drainage may drain onto private property.",
      sources: [sources.theColonyEdm],
    },
  ],
  faqs: [
    { question: "Do I need a permit before grading a lot in The Colony?", answer: "Yes. A City Grading and Storm Water Pollution Control Permit is required before any ground disturbance, and a separate grading permit covers grading-only or early grading before final plans are approved." },
    { question: "Can I run loud construction equipment at night in The Colony?", answer: "Ordinance 2014-2053 treats construction equipment that annoys neighbors, particularly between 10 p.m. and 7 a.m., as a noise nuisance unless City Council grants a special exception." },
    { question: "What do I need before starting a site that needs a SWPPP?", answer: "Two City-approved SWPPP booklets, a posted Primary Operator site notice, and proof of a filed TCEQ NOI when acreage rules require it. No work starts until the City approves the plan." },
    { question: "Do driveways on SH 121 or FM 423 need TxDOT approval?", answer: "Yes. After the City accepts the driveway design, the City Engineer submits a permit application to TxDOT." },
  ],
  nearbyCities: ["lewisville", "frisco", "little-elm", "carrollton", "dallas"],
  heroImage: {
    src: "/images/locations/the-colony-tx-construction-equipment-rental.webp",
    alt: "Excavator and padfoot roller compacting a fenced commercial pad near a divided highway corridor in The Colony, Texas",
  },
  guides: [sitePrepGuide, compactionGuideLink, generatorGuideLink],
};

export const coppell: CityEntry = {
  name: "Coppell",
  slug: "coppell",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Coppell is in the northwest corner of Dallas County near DFW International Airport, the Elm Fork of the Trinity River and major freeways.",
  metaDescription:
    "Construction equipment rentals in Coppell, TX: lifts, excavators and compactors for commercial and ROW work, plus City work hours and lane-closure rules.",
  localIntro: [
    "Coppell occupies the extreme northwest corner of Dallas County near DFW International Airport, the Elm Fork of the Trinity River and the junctions of Interstate 635, State Highway 121 and Interstate 35. The Handbook of Texas notes Grapevine Creek, Denton Creek and Cottonwood Branch flowing through the city, and a history that runs from a railroad depot renamed for financier George Coppell to a modern airport-adjacent suburb.",
    "Commercial fit-outs, light industrial pads and right-of-way utility work drive most equipment rentals here. Use this page to match machines to Coppell work, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "Right-of-way work runs on a strict clock. The City's ROW Use Permit allows work activity from 7 a.m. to 7 p.m. Monday through Friday only, and traffic lane closures are limited to 9:30 a.m. to 3:30 p.m. unless the City Engineer approves otherwise. Weekend and holiday work needs a prior written request.",
    "Building construction noise near homes follows a related schedule: 7 a.m. to 7 p.m. Monday through Friday and 9 a.m. to 7 p.m. on Saturdays, Sundays and listed legal holidays, unless the City Manager issues a written permit for urgent public necessity.",
    "Warehouse and commercial buildings near the airport corridor bring telehandlers, forklifts and scissor lifts. Utility cuts need density testing when required, OSHA trench safety on site, and Texas811 locates before digging.",
  ],
  featuredEquipment: [
    { slug: "scissor-lift-rental", reason: "Interior and warehouse work on commercial and light-industrial buildings." },
    { slug: "telehandler-rental", reason: "Placing materials on commercial pads and buildings near the SH 121 corridor." },
    { slug: "forklift-rental", reason: "Unloading and stocking on paved commercial and warehouse sites." },
    { slug: "mini-excavator-rental", reason: "Utility services and tight ROW work under the City's weekday-only hours." },
    { slug: "compactor-rental", reason: "Trench backfill where density tests may be required at the applicant's expense." },
    { slug: "boom-lift-rental", reason: "Exterior facade and height work on commercial buildings." },
  ],
  siteConsiderations: [
    {
      title: "ROW work hours and lane closures",
      text: "Under the Right-of-Way Use Permit, work activity is permitted from 7 a.m. to 7 p.m. Monday through Friday only. Traffic lane closures are allowed from 9:30 a.m. until 3:30 p.m. only unless the City Engineer approves otherwise, and no work is to be done in collector roadways before 9:30 a.m. or after 3:30 p.m. Prior written request is required for weekends and holidays.",
      sources: [sources.coppellRowPermit],
    },
    {
      title: "Construction noise near residences",
      text: "Commercial construction requirements limit construction activity related to buildings and accessory structures on or adjacent to a residential district or structure to 7 a.m.–7 p.m. Monday through Friday and 9 a.m.–7 p.m. on Saturdays, Sundays and listed legal holidays, unless the City Manager or designee issues a written permit for urgent public necessity.",
      sources: [sources.coppellCommercial],
    },
    {
      title: "ROW permit, notice and erosion control",
      text: "A valid approved City permit must stay on site. Adjacent property owners must be notified of the timeline and contractor contacts. Erosion controls must follow Ordinance No. 91-514, traffic control must follow Texas MUTCD standards, and lane closures need a flashing arrow board. Grading is restored or improved and sod replaced when necessary.",
      sources: [sources.coppellRowPermit],
    },
    {
      title: "Locates, trench safety and density tests",
      text: "Utility locates must be done in advance through 811 or the Texas811 portal. The permit summary requires following OSHA trench safety guidelines at all times, and density tests may be required in trench lines at the applicant's expense.",
      sources: [sources.coppellRowPermit, sources.utilitiesCode251, sources.texas811, sources.oshaTrenching],
    },
    {
      title: "Airport airspace",
      text: "Coppell sits northeast of DFW International Airport. FAA notice is required for construction or alteration more than 200 feet above ground, or that exceeds a 100:1 slope within 20,000 feet of a qualifying runway; temporary structures such as cranes are covered. File Form 7460-1 at least 45 days before work when it applies.",
      sources: [sources.tshaCoppell, sources.faaPart77, sources.faaForm7460],
    },
    {
      title: "Engineering permits",
      text: "Engineering permits, including Chapter 284 submissions, are handled through the Engineering Department and the City's online Citizen Self-Service portal.",
      sources: [sources.coppellEngineering],
    },
  ],
  faqs: [
    { question: "Can I work in a Coppell right-of-way on Saturday?", answer: "Only with a prior written request. The ROW Use Permit allows work activity 7 a.m. to 7 p.m. Monday through Friday only unless weekend or holiday work is requested in writing and approved." },
    { question: "When are lane closures allowed in Coppell?", answer: "Traffic lane closures are limited to 9:30 a.m. to 3:30 p.m. unless the City Engineer approves otherwise, and collector roadways follow the same daytime window." },
    { question: "What are construction noise hours next to homes in Coppell?", answer: "7 a.m. to 7 p.m. Monday through Friday and 9 a.m. to 7 p.m. on Saturdays, Sundays and listed legal holidays, unless the City Manager issues a written permit for urgent public necessity." },
    { question: "Do I need density tests on a Coppell utility trench?", answer: "The ROW permit summary says density tests may be required in trench lines at the applicant's expense. Confirm what the approved plans require before backfill." },
  ],
  nearbyCities: ["grapevine", "irving", "carrollton", "flower-mound", "farmers-branch", "dallas"],
  heroImage: {
    src: "/images/locations/coppell-tx-construction-equipment-rental.webp",
    alt: "Scissor lift and telehandler on a commercial building pad beside a warehouse shell in Coppell, Texas",
  },
  guides: [scissorLiftGuideLink, compactionGuideLink, utilityLocatesGuideLink],
};

const concreteGuideLink: CityGuideLink = {
  slug: "choosing-concrete-equipment",
  reason: "Mixer, power trowel and saw choices, plus OSHA silica rules for cutting.",
};

const wheelLoaderGuideLink: CityGuideLink = {
  slug: "wheel-loader-vs-skid-steer",
  reason: "Pick the right loader for stockpiles, truck loading and tight lots.",
};

export const lancaster: CityEntry = {
  name: "Lancaster",
  slug: "lancaster",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Lancaster is in southern Dallas County, about fourteen miles south of Dallas, with Ten Mile Creek and its tributaries running through the area.",
  metaDescription:
    "Construction equipment rentals in Lancaster, TX: excavators, compactors and trenchers, plus City ROW work hours, grading permits and floodplain fill rules.",
  localIntro: [
    "Lancaster sits at the junction of State Highway 342 and Pleasant Run Road in southern Dallas County. The Handbook of Texas notes that Ten Mile Creek and its tributaries run throughout the area, and points to Lancaster Airport and a town square renovated in the mid-1970s.",
    "Utility work in the right-of-way, grading on open tracts and fill near creeks shape a lot of equipment choices here. Use this page to match machines to Lancaster rules, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "Lancaster writes its right-of-way hours into its Code. Nonemergency excavation and boring run from 7 a.m. to 7 p.m. unless the City grants permission, and other work that needs an inspection runs Monday through Friday from 7 a.m. until thirty minutes before sundown, with no work on City holidays. Saturday ROW work needs the right-of-way manager's approval and notice by noon on the Thursday before.",
    "Creek corridors matter for earthwork. The City's grading permit form asks whether the site is in a FEMA Special Flood Hazard Area, and its floodplain guidelines set compaction for fill under new buildings and require FEMA approval of a CLOMR, when one is needed, before construction in the floodplain.",
    "Excavators, trenchers and compactors fit the utility and site work; skid steers and wheel loaders handle spreading, cleanup and loading. Plan Texas811 locates, the City's 48-hour notices and OSHA trench protection into the schedule before the machines arrive.",
  ],
  featuredEquipment: [
    { slug: "excavator-rental", reason: "Utility mains and site grading where creek tributaries cross open tracts." },
    { slug: "mini-excavator-rental", reason: "Service lines and ROW cuts inside the City's daytime work window." },
    { slug: "compactor-rental", reason: "Floodplain fill held to 95% Standard Proctor under new buildings." },
    { slug: "trencher-rental", reason: "Long utility runs once ROW permits and locates are in place." },
    { slug: "skid-steer-rental", reason: "Spreading fill, restoring disturbed ground and daily cleanup." },
    { slug: "wheel-loader-rental", reason: "Loading trucks and moving stockpiles on larger graded sites." },
  ],
  siteConsiderations: [
    {
      title: "ROW work hours and Saturdays",
      text: "Under Code sec. 24.09.049, nonemergency excavation and boring in the right-of-way take place between 7 a.m. and 7 p.m. unless the City grants permission. Other work requiring an inspection is done between 7 a.m. and thirty minutes before sundown, Monday through Friday, and no work is performed on holidays. Saturday work needs the right-of-way manager's approval, with notice no later than noon on the Thursday before. These hours apply to ROW work, not to work on private lots.",
      sources: [sources.lancasterRowCode],
    },
    {
      title: "ROW permits, registration and notices",
      text: "A permit is required for any work in the City right-of-way, every contractor must be registered with the City, and the Public Works inspector needs 48 hours' notice before work starts. Applications for excavation deeper than five feet must include a trench safety design sealed by a licensed professional engineer, and the City issues or denies a permit within ten days of a complete application. The ROW user also notifies the City after initial backfill and at completion.",
      sources: [sources.lancasterRowInfo, sources.lancasterRowCode, sources.lancasterDevHandbook],
    },
    {
      title: "Traffic control and lane closures",
      text: "A Traffic Control Plan meeting the Texas MUTCD is required when working closer than 36 inches to the edge of pavement or back of curb. Lane closures must be approved 48 hours in advance so public safety notifications can be made.",
      sources: [sources.lancasterRowInfo],
    },
    {
      title: "Grading permits and erosion control",
      text: "The City's grading permit form asks for the estimated disturbed area, whether a SWPPP has been prepared and whether the site is in a FEMA flood zone, and requires an erosion control plan sealed by a licensed engineer plus a copy of the Notice of Intent when one applies. Projects disturbing one acre or more must send a copy of the Construction Site Notice or Notice of Intent to the Director of Public Works.",
      sources: [sources.lancasterGrading, sources.lancasterErosion, sources.tceqConstructionStormwater],
    },
    {
      title: "Floodplain fill and permits",
      text: "The Handbook of Texas notes Ten Mile Creek and its tributaries running throughout the Lancaster area. The City's floodplain guidelines require City-approved construction plans before site work, FEMA approval of a Conditional Letter of Map Revision before construction when one is required, and fill for new buildings compacted to 95% Standard Proctor density within 3% of optimum moisture unless the approved plans say otherwise. The permit expires if no work starts within 180 days.",
      sources: [sources.lancasterFloodplain, sources.tshaLancaster],
    },
    {
      title: "Equipment noise hours",
      text: "Lancaster's noise article exempts construction equipment operating between 7 a.m. and 7 p.m. Outside those hours, construction equipment falls under the City's general noise rules, so plan night work only after checking with the City.",
      sources: [sources.lancasterNoise],
    },
    {
      title: "Locates and trench safety",
      text: "The City's ROW rules require utility locates under the state's Underground Facility Damage Prevention and Safety Act. Texas law requires notice to the one-call center at least 48 hours before digging, not counting weekends and holidays. OSHA requires a protective system for trenches 5 feet deep or more unless the excavation is in stable rock.",
      sources: [sources.lancasterRowCode, sources.utilitiesCode251, sources.texas811, sources.oshaTrenching],
    },
  ],
  faqs: [
    { question: "What are right-of-way work hours in Lancaster?", answer: "Nonemergency excavation and boring run 7 a.m. to 7 p.m. unless the City grants permission. Other inspected ROW work runs 7 a.m. to thirty minutes before sundown, Monday through Friday, with no work on holidays." },
    { question: "Can I work in a Lancaster right-of-way on Saturday?", answer: "Only with approval from the right-of-way manager. Notice must reach the City no later than noon on the Thursday before the Saturday." },
    { question: "When does a Lancaster ROW application need an engineered trench design?", answer: "When the excavation will be deeper than five feet. The application must then include a trench safety design sealed by a licensed professional engineer unless the law provides otherwise." },
    { question: "How must fill be compacted in a Lancaster floodplain?", answer: "The City's floodplain guidelines call for fill under new buildings to reach 95% Standard Proctor density within 3% of optimum moisture, unless the City-approved plans specify something else." },
  ],
  nearbyCities: ["desoto", "duncanville", "cedar-hill", "waxahachie", "red-oak", "dallas"],
  heroImage: {
    src: "/images/locations/lancaster-tx-construction-equipment-rental.webp",
    alt: "Excavator placing clay fill beside a padfoot roller on a graded tract near a tree-lined creek in Lancaster, Texas",
  },
  guides: [utilityLocatesGuideLink, trenchSafetyGuideLink, compactionGuideLink],
};

export const waxahachie: CityEntry = {
  name: "Waxahachie",
  slug: "waxahachie",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Waxahachie is the Ellis County seat, on Interstate 35E and U.S. Highway 287 about thirty miles south of Dallas.",
  metaDescription:
    "Construction equipment rentals in Waxahachie, TX: excavators, loaders and compactors for growth-area site work, plus City grading and floodplain rules.",
  localIntro: [
    "Waxahachie is the county seat of Ellis County, on Interstate 35E and U.S. Highway 287 about thirty miles south of Dallas. The Handbook of Texas calls it the Gingerbread City for its pre-1900 homes and notes the 1897 courthouse on the square and some 300 local structures on the National Register of Historic Places.",
    "Census counts show the city growing from 29,621 people in 2010 to 41,140 in 2020, and new subdivisions and commercial pads drive much of the earthwork. Use this page to match machines to Waxahachie rules, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "Grading is where Waxahachie's rules bite first. Before any grading, tree clearing or soil disturbance of an acre or more, the City requires a grading plan, an erosion control plan, a stormwater pollution prevention plan, a posted construction sign and erosion controls installed and inspected by the Public Works inspector. Grading can't start until the Public Works Director issues a letter of authorization.",
    "Floodplains add a second check. The City says any development in the floodplain without a permit is illegal, and points builders on Zone A properties to FEMA's Base Level Engineering viewer for the 1% annual chance flood elevation.",
    "Excavators, wheel loaders and compactors carry the subdivision and pad work; skid steers and trenchers fill in on utilities and finish grading. Near the historic square, compact machines fit tighter lots better than production equipment.",
  ],
  featuredEquipment: [
    { slug: "excavator-rental", reason: "Mass grading, detention and utility mains on new subdivision tracts." },
    { slug: "wheel-loader-rental", reason: "Stockpiles and truck loading on larger graded sites." },
    { slug: "compactor-rental", reason: "Building pads and street subgrade built to NCTCOG-based City standards." },
    { slug: "skid-steer-rental", reason: "Finish grading, erosion-control installs and cleanup." },
    { slug: "trencher-rental", reason: "Long utility and irrigation runs in growing neighborhoods." },
    { slug: "mini-excavator-rental", reason: "Tight lots and service work near the historic downtown." },
  ],
  siteConsiderations: [
    {
      title: "Historic core, growing edges",
      text: "The Handbook of Texas counts some 300 Waxahachie structures on the National Register of Historic Places, including the 1897 courthouse on the square, while Census counts show the population rising from 29,621 in 2010 to 41,140 in 2020. Expect tight infill near downtown and new-ground grading on the edges, and size equipment to each.",
      sources: [sources.tshaWaxahachie, sources.censusWaxahachie],
    },
    {
      title: "Grading one acre or more",
      text: "Under Chapter 33, Article XII, Division 3 (Erosion Control), soil disturbance of one acre or more requires a grading plan, an erosion control plan, a stormwater pollution prevention plan, a posted construction sign with the operator's contact information and the SWPPP location, and erosion controls installed and inspected by the Public Works inspector. Submit the Early Grading Form to the City Engineer and inspector; grading can't begin until the Public Works Director issues a letter of authorization. Sites of 5 acres or more also submit a Notice of Intent to TCEQ.",
      sources: [sources.waxahachieGrading, sources.tceqConstructionStormwater],
    },
    {
      title: "Sites under one acre",
      text: "Building permits on smaller sites require an erosion control plan. The City says it doesn't regulate grading that doesn't require a building permit and treats problems from that grading as civil matters, so erosion controls still protect you and your neighbors.",
      sources: [sources.waxahachieGrading],
    },
    {
      title: "Floodplain development",
      text: "All development in the City requires local and state permits, and the City says development in the floodplain without a permit is illegal. Contact Planning before building or filling. On Zone A properties, FEMA's Base Level Engineering viewer gives the 1% annual chance flood elevation, and the USGS Waxahachie Creek gauge offers water-level alerts.",
      sources: [sources.waxahachieFloodplain],
    },
    {
      title: "Public infrastructure standards and inspection",
      text: "Public works construction follows the City's Standard Construction Details and the NCTCOG Standard Specifications for Public Works Construction. City staff inspect public improvements, and the developer is responsible for additional City inspection expense after normal business hours; the Public Works forms list a Saturday overtime inspection request for public infrastructure.",
      sources: [sources.waxahachieThoroughfare, sources.waxahachiePermits],
    },
    {
      title: "ROW permits and master plans",
      text: "Public Works issues Franchise Right-of-Way and Water & Sewer Right-of-Way permits. While those forms are being updated, the City asks applicants to request copies from Public Works by email. Developers should also check the City's Water and Wastewater Master Plans and thoroughfare plan, which can affect layout, access and dedications.",
      sources: [sources.waxahachiePermits, sources.waxahachieDevelopment],
    },
    {
      title: "Locates and trench safety",
      text: "Texas law requires notice to the one-call center at least 48 hours before digging, not counting weekends and holidays. OSHA requires a protective system for trenches 5 feet deep or more unless the excavation is in stable rock.",
      sources: [sources.utilitiesCode251, sources.texas811, sources.oshaTrenching],
    },
  ],
  faqs: [
    { question: "Do I need City approval before grading in Waxahachie?", answer: "For soil disturbance of one acre or more, yes. The City requires grading and erosion control plans, a SWPPP, a posted sign and inspected erosion controls, and grading can't begin until the Public Works Director issues a letter of authorization." },
    { question: "What about grading under an acre in Waxahachie?", answer: "Building permits require an erosion control plan. The City says it doesn't regulate grading that doesn't require a building permit, and treats resulting problems as civil matters." },
    { question: "Can I fill land in a Waxahachie floodplain?", answer: "Only with permits. The City says any development in the floodplain without a permit is illegal and asks builders to contact Planning before building, filling or otherwise developing." },
    { question: "Can City inspectors work outside normal hours in Waxahachie?", answer: "Inspection after normal business hours can be arranged, but the developer is responsible for the City's additional inspection expense. Public Works lists a Saturday overtime inspection request for public infrastructure." },
  ],
  nearbyCities: ["lancaster", "desoto", "cedar-hill", "midlothian", "ennis", "red-oak", "dallas"],
  heroImage: {
    src: "/images/locations/waxahachie-tx-construction-equipment-rental.webp",
    alt: "Wheel loader and excavator on a large graded clay pad with wood-framed houses under construction in Waxahachie, Texas",
  },
  guides: [sitePrepGuide, wheelLoaderGuideLink, compactionGuideLink],
};

export const duncanville: CityEntry = {
  name: "Duncanville",
  slug: "duncanville",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Duncanville is a southwestern Dallas County suburb west of the intersection of Interstate 20 and U.S. Highway 67.",
  metaDescription:
    "Construction equipment rentals in Duncanville, TX: mini excavators, compactors and concrete tools for ROW and infill work, plus City permit and trench rules.",
  localIntro: [
    "Duncanville lies west of the intersection of Interstate 20 and U.S. Highway 67 in southwestern Dallas County. The Handbook of Texas traces it from an 1880 railroad switch to a Dallas suburb whose commerce spread from Main Street to west-side shopping centers and the U.S. 67 corridor.",
    "In an established city, much of the equipment work is utility service, street and sidewalk restoration and redevelopment on existing lots. Use this page to match machines to Duncanville rules, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "Duncanville's right-of-way permit is short-lived and detailed. Any work, excavation, service installation or blocking in City right-of-way or easements needs a permit, which is valid for only 14 days. The City locates its own utilities and returns the permit within five days, weather permitting, while franchise utility locates go through 811.",
    "The City's ROW inspection rules read like a jobsite checklist: a safety inspection before work starts, a fence around any excavation left open overnight, excavated material hauled off the same day and restoration within ten business days of substantial completion.",
    "Mini excavators, compactors and concrete tools handle most ROW and service work; skid steers and trenchers help with longer runs and cleanup. Size the crew and equipment so trenches can be backfilled the same day.",
  ],
  featuredEquipment: [
    { slug: "mini-excavator-rental", reason: "Service connections and ROW cuts on established residential streets." },
    { slug: "compactor-rental", reason: "Trench backfill that must pass the City's density testing." },
    { slug: "concrete-equipment-rental", reason: "Saws and finishing tools for pavement, curb and sidewalk restoration." },
    { slug: "skid-steer-rental", reason: "Same-day removal of excavated material and site cleanup." },
    { slug: "trencher-rental", reason: "Longer utility runs, opened only as far as crews can backfill each day." },
    { slug: "excavator-rental", reason: "Larger mains and redevelopment sites along the commercial corridors." },
  ],
  siteConsiderations: [
    {
      title: "An established suburb",
      text: "Duncanville incorporated in 1947 and grew as a Dallas suburb, with commerce spreading from Main Street to west-side shopping centers and U.S. 67. Work on its established streets, alleys and easements falls under the City's right-of-way rules below.",
      sources: [sources.tshaDuncanville],
    },
    {
      title: "ROW permits, locates and traffic plans",
      text: "Any company or utility that plans to work, excavate, install services, block or otherwise disturb City right-of-way or easements needs a Right-of-Way Permit, which is valid for 14 days. The City locates City utilities in the work area and returns the permit within five days, weather permitting; request franchise locates through 811. If work reroutes traffic, Traffic Control and Proposed Route Plans must be approved before work begins.",
      sources: [sources.duncanvilleRow],
    },
    {
      title: "Online applications and inspections",
      text: "ROW applications are filed online in My Government Online by a company pre-registered as a ROW utility provider or contractor. Schedule a safety inspection at least two business days before construction starts, and again before resuming if work pauses more than a week. A copy of the approved permit and plans stays on site, and a competent person who is fluent in English must be present during active work.",
      sources: [sources.duncanvilleRowChecklist, sources.duncanvilleRowInspections],
    },
    {
      title: "Notice and 811 timing",
      text: "Notify adjacent property owners at least 48 hours before construction, and do it before requesting locates. The City's FAQ asks for 811 requests no less than 48 hours and no more than 14 days before excavation, and excavation can't begin until the locate process is complete.",
      sources: [sources.duncanvilleRowInspections, sources.utilitiesCode251, sources.texas811],
    },
    {
      title: "Boring and excavation rules",
      text: "Missile or similar impact boring is prohibited. Bores and underground facilities must sit at least 36 inches below top of curb. Don't store dirt or debris on traveled lanes or paved surfaces, and haul excavated material away the same day. Excavations left open overnight need an anchored safety fence (caution tape isn't a substitute), excavations can't stay open more than 72 hours without cover, and an open trench can't run more than 200 feet ahead of installation.",
      sources: [sources.duncanvilleRowInspections],
    },
    {
      title: "Backfill, plates and restoration",
      text: "The permittee provides density testing for trench backfill in the right-of-way. Steel plates over pavement cuts must be at least 1 inch thick and extend at least 1 foot beyond the trench on all sides. Restoration is due within ten business days of substantial completion and before the permit expires, followed by a two-year warranty period.",
      sources: [sources.duncanvilleRowInspections],
    },
    {
      title: "Night noise",
      text: "Duncanville's noise ordinance prohibits loud and disturbing noise from construction or combustion engines that may disturb a reasonable person between 10 p.m. and 7 a.m.",
      sources: [sources.duncanvilleNoise],
    },
  ],
  faqs: [
    { question: "How long is a Duncanville right-of-way permit valid?", answer: "Fourteen days. Call the City for an extension, and request one in writing if work and restoration won't be finished within ten business days of the permit's expiration date." },
    { question: "Who locates City utilities in Duncanville?", answer: "The City locates its own utilities in the permitted work area and returns the permit within five days, weather permitting. Franchise utility locates are requested through 811." },
    { question: "Can I use a missile to bore under a Duncanville street?", answer: "No. The City's ROW rules prohibit missiles and similar impact boring methods, and bores must sit at least 36 inches below top of curb." },
    { question: "How long can an excavation stay open in Duncanville's right-of-way?", answer: "No more than 72 hours unless it's covered with plywood or approved material and secured with safety fencing. Trenches shouldn't be opened farther than crews can backfill the same day." },
  ],
  nearbyCities: ["cedar-hill", "desoto", "grand-prairie", "lancaster", "dallas"],
  heroImage: {
    src: "/images/locations/duncanville-tx-construction-equipment-rental.webp",
    alt: "Mini excavator in a shallow street cut beside a walk-behind concrete saw and plate compactor in Duncanville, Texas",
  },
  guides: [utilityLocatesGuideLink, trenchSafetyGuideLink, concreteGuideLink],
};

export const hurst: CityEntry = {
  name: "Hurst",
  slug: "hurst",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Hurst is a Mid-Cities community in northeast Tarrant County on State Highways 121 and 10, north of the West Fork of the Trinity River.",
  metaDescription:
    "Construction equipment rentals in Hurst, TX: mini excavators, skid steers and lifts for infill and ROW work, plus City permit, locate and floodplain rules.",
  localIntro: [
    "Hurst is on State Highways 121 and 10, north of the West Fork of the Trinity River in northeast Tarrant County. The Handbook of Texas describes a Mid-Cities community that grew around the Rock Island line, Bell Helicopter, North East Mall and the opening of DFW Airport, and had nearly reached the limits of expansion by the 1970s.",
    "With little open land left, most equipment work here is redevelopment, utility service and right-of-way work on established lots. Use this page to match machines to Hurst rules, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "Hurst ties a lot of work to one permit. The City's construction permit covers work in public right-of-way and easements and also land disturbance or development on private property, and every dig or aerial job in the right-of-way, including tree trimming, needs a ROW permit through the City's online system.",
    "Locates follow the permit. City water and sewer line locates are issued only after a permit number is in hand, with a map, address and stakes or markings, and the City asks for 24 to 48 hours.",
    "Mini excavators, skid steers and compactors fit infill and service work; boom lifts cover aerial work over streets and easements. Floodplain permits apply to grading, paving and even equipment storage inside mapped flood zones.",
  ],
  featuredEquipment: [
    { slug: "mini-excavator-rental", reason: "Service lines and utility repairs on built-out residential lots." },
    { slug: "skid-steer-rental", reason: "Demolition cleanup, grading and backfill on redevelopment sites." },
    { slug: "compactor-rental", reason: "Backfill and subgrade under restored streets, curbs and drive approaches." },
    { slug: "boom-lift-rental", reason: "Aerial ROW work, including tree trimming, under a City permit." },
    { slug: "trencher-rental", reason: "Utility runs in easements once locates are marked." },
    { slug: "excavator-rental", reason: "Larger redevelopment pads and drainage work near creeks." },
  ],
  siteConsiderations: [
    {
      title: "ROW permits for ground and aerial work",
      text: "All work in the public right-of-way (street and/or easement) requires a ROW permit, applied for through the City's ROWay platform. That includes digging and aerial work such as tree trimming, for private development or franchise utilities. Permittees provide a certificate of liability insurance, and subcontractors working in City easements or right-of-way must be listed as additional insureds or apply for their own permit.",
      sources: [sources.hurstRow],
    },
    {
      title: "Construction permits and bonds",
      text: "Public Works says a construction permit is required for work in public right-of-way and easements and also covers land disturbance and development on private property. Cutting public streets, curbs, sidewalks or drive approaches, or tapping public utilities, needs a bond in addition to the ROW permit. Contractors register with the City annually.",
      sources: [sources.hurstPwFaq, sources.hurstRow, sources.hurstForms],
    },
    {
      title: "City line locates",
      text: "City water and sewer locates require a permit from the Engineering Division first; the request needs the permit number, a map, the address and stakes or markings, and the City asks for 24 to 48 hours. Traffic signal lines are located separately. Texas law also requires one-call notice at least 48 hours before digging, not counting weekends and holidays.",
      sources: [sources.hurstPwFaq, sources.utilitiesCode251, sources.texas811],
    },
    {
      title: "Floodplain development",
      text: "Hurst lies north of the West Fork of the Trinity River. A floodplain permit is required before any development inside the FEMA-mapped Special Flood Hazard Area. The City's definition of development includes filling, grading, paving, excavation and drilling, and the storage of equipment or materials, so a staging yard in the floodplain needs the same review as fill.",
      sources: [sources.hurstPwFaq, sources.tshaHurst],
    },
    {
      title: "Erosion control and stormwater plans",
      text: "Engineering plans for development must include an Erosion and Sediment Control Plan under Code sec. 26-183 and a post-construction stormwater management plan under sec. 26-184, with drainage designed to the City's iSWM Criteria Manual. The Engineering forms page also lists a grading permit application.",
      sources: [sources.hurstEngChecklist, sources.hurstForms],
    },
    {
      title: "After-hours work",
      text: "The Engineering Division publishes an After Hours Construction Permit and standards. Check those requirements before planning night or weekend work in the right-of-way.",
      sources: [sources.hurstForms],
    },
  ],
  faqs: [
    { question: "Do I need a Hurst permit to trim trees over the right-of-way?", answer: "Yes. The City requires a ROW permit for all work in the public right-of-way, including aerial work such as tree trimming, for private development or franchise utilities." },
    { question: "How do I get City water and sewer locates in Hurst?", answer: "Get a permit from the Engineering Division first. The locate request needs the permit number, a map, the address and stakes or markings, and the City asks for 24 to 48 hours." },
    { question: "Does storing equipment in a Hurst floodplain need a permit?", answer: "It can. The City requires a floodplain permit before any development in the mapped flood zone, and its definition of development includes the storage of equipment or materials." },
    { question: "When does Hurst require a bond for ROW work?", answer: "When the work cuts public streets, curbs, sidewalks or drive approaches, or makes taps on public utilities. The bond is required in addition to the ROW permit." },
  ],
  nearbyCities: ["bedford", "euless", "north-richland-hills", "haltom-city", "colleyville", "fort-worth", "dallas"],
  heroImage: {
    src: "/images/locations/hurst-tx-construction-equipment-rental.webp",
    alt: "Compact articulating boom lift with outriggers down and a skid steer on a commercial lot in Hurst, Texas",
  },
  guides: [utilityLocatesGuideLink, compactGuide, rentalChecklistGuideLink],
};

export const farmersBranch: CityEntry = {
  name: "Farmers Branch",
  slug: "farmers-branch",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Farmers Branch is in northwestern Dallas County on Interstate 35 and State Highway 77, about twelve miles north of downtown Dallas.",
  metaDescription:
    "Construction equipment rentals in Farmers Branch, TX: mini excavators, saws and lifts for ROW and commercial work, plus City work hours and street-cut rules.",
  localIntro: [
    "Farmers Branch sits on Interstate 35 and State Highway 77 about twelve miles north of downtown Dallas. The Handbook of Texas traces it to the Peters Colony's first office in 1845 and, by the 1990s, to dozens of manufacturers, Fortune 500 companies and Brookhaven Community College within the city limits.",
    "Utility work in streets and easements, commercial renovation and industrial upkeep account for much of the equipment demand. Use this page to match machines to Farmers Branch rules, then confirm availability, delivery and terms with providers that serve your site.",
  ],
  useCaseContext: [
    "Right-of-way work in Farmers Branch keeps to a short weekday window. The City's general permit provisions allow work from 7 a.m. to 4 p.m. Monday through Friday, limit thoroughfare lane closures to 9 a.m. to 3:30 p.m. and prohibit weekend and holiday work without prior written permission.",
    "Street cuts come with exact restoration rules: full-depth saw cuts, temporary repairs within two business days and permanent concrete within 14 working days, plated until it reaches strength. Boring has to be traceable and steerable, and trenchless methods are required under driveways, streets and landscaped areas.",
    "Mini excavators, compactors and concrete saws fit the ROW work; scissor lifts and forklifts serve office and industrial interiors. Construction near homes follows separate noise hours.",
  ],
  featuredEquipment: [
    { slug: "mini-excavator-rental", reason: "Utility work in streets and easements inside the 7 a.m.–4 p.m. ROW window." },
    { slug: "concrete-equipment-rental", reason: "Full-depth saw cuts and high-early-strength pavement repairs." },
    { slug: "compactor-rental", reason: "Backfill to 95% under paving and 90% elsewhere." },
    { slug: "skid-steer-rental", reason: "Daily removal of debris and excess excavated material." },
    { slug: "scissor-lift-rental", reason: "Interior renovation in office and commercial buildings." },
    { slug: "forklift-rental", reason: "Material handling at manufacturing and warehouse sites." },
  ],
  siteConsiderations: [
    {
      title: "ROW work hours and lane closures",
      text: "The City's ROW permit provisions set work hours of 7 a.m. to 4 p.m., Monday through Friday. Construction is prohibited on weekends and holidays at any hour without prior written permission, and thoroughfare lanes may be blocked only from 9 a.m. to 3:30 p.m. on weekdays. Requests for exceptions go in at least two business days ahead. No more than one lane of a two-lane street, or one lane per direction on four-lane streets, may be closed without City authorization.",
      sources: [sources.farmersBranchRow],
    },
    {
      title: "City locates and facility clearances",
      text: "Request locates of City water, sewer, storm sewer, traffic signal and irrigation lines at least three business days ahead; non-City facilities are located through the one-call system. New facilities must stay at least 3 feet from the back of curb and from City facilities such as meters, valves and manholes, and at least 5 feet from fire hydrants.",
      sources: [sources.farmersBranchRow, sources.utilitiesCode251, sources.texas811],
    },
    {
      title: "Boring and backfill",
      text: "Borings must use traceable, steerable equipment, with bore marks and depths placed as the bore progresses. Trenchless methods are required under driveways, streets and landscaped areas, and bores 4 inches or larger are pressure grouted. Backfill must be compacted to 95% under paving and 90% elsewhere.",
      sources: [sources.farmersBranchRow],
    },
    {
      title: "Street cuts and restoration",
      text: "Where trenches cross streets, saw-cut the pavement full depth and remove at least 3 feet wider than the trench. Temporary repairs are due within two business days, and permanent pavement within 14 working days using concrete that reaches 3,600 psi within 72 hours, covered with a steel plate until it gets there. Trenches are plated at the end of each workday, debris and unused spoil are removed daily, and signs, trees and landscaping are restored within 21 days.",
      sources: [sources.farmersBranchRow],
    },
    {
      title: "Construction noise near homes",
      text: "Ordinance 3839 (2023) prohibits construction activities involving the erection, excavation, demolition, alteration or repair of buildings or structures in a residential district or within 500 feet of an occupied home before 7 a.m. or after 7 p.m. on weekdays and Saturday. Sunday hours are shorter and end at 5 p.m. The City Manager can permit urgent public-safety work.",
      sources: [sources.farmersBranchNoise],
    },
    {
      title: "Industrial and office buildings",
      text: "The Handbook of Texas records Farmers Branch manufacturers making steel products, tile, cement, asphalt, machine parts and food products, and later printing and publishing firms. Older plants and office buildings bring interior lift work and forklift moves on paved yards; OSHA requires forklift operators to be trained and evaluated before they run the truck.",
      sources: [sources.tshaFarmersBranch, sources.oshaMaterialHandling],
    },
    {
      title: "City design standards",
      text: "ROW construction follows the latest NCTCOG Standard Specifications for Public Works Construction unless the permit or approved plans say otherwise. Engineering publishes the City's design manual for water, sanitary sewer and paving and its standard construction details.",
      sources: [sources.farmersBranchRow, sources.farmersBranchEngineering],
    },
  ],
  faqs: [
    { question: "What are right-of-way work hours in Farmers Branch?", answer: "7 a.m. to 4 p.m., Monday through Friday. Weekend and holiday work needs prior written permission, and exception requests go in at least two business days ahead." },
    { question: "When can I close a thoroughfare lane in Farmers Branch?", answer: "From 9 a.m. to 3:30 p.m., Monday through Friday. Normally only one lane of a two-lane street, or one lane in each direction on four-lane streets, may be closed at a time." },
    { question: "How fast must a Farmers Branch street cut be repaired?", answer: "Temporary repairs within two business days and permanent pavement within 14 working days, using concrete that reaches 3,600 psi within 72 hours and stays plated until it does." },
    { question: "What are construction hours near homes in Farmers Branch?", answer: "Within a residential district or 500 feet of an occupied home, construction is prohibited before 7 a.m. or after 7 p.m. on weekdays and Saturday. Sunday hours are shorter and end at 5 p.m." },
  ],
  nearbyCities: ["carrollton", "irving", "coppell", "university-park", "dallas"],
  heroImage: {
    src: "/images/locations/farmers-branch-tx-construction-equipment-rental.webp",
    alt: "Scissor lift and forklift carrying a lumber pallet at an open warehouse bay in Farmers Branch, Texas",
  },
  guides: [concreteGuideLink, utilityLocatesGuideLink, scissorLiftGuideLink],
};

// Launch-city rebuilds (2026-11-13): Mesa and Tempe moved from the shared template to rich pages.
export const mesa: CityEntry = {
  name: "Mesa",
  slug: "mesa",
  region: "the East Valley",
  shortDescription: "Mesa is a major East Valley city in the Phoenix metro area.",
  metaDescription:
    "Construction equipment rentals in Mesa, AZ: excavators, loaders and lifts for Gateway Area sites and older streets, plus Mesa pavement-cut, traffic and noise rules.",
  localIntro: [
    "Mesa stretches across much of the East Valley, from established neighborhoods around downtown to the Gateway Area in the southeast. The City's economic development office describes that district as a 35-square-mile aerotropolis anchored by Mesa Gateway Airport, built around aerospace, logistics and advanced manufacturing.",
    "Equipment work splits along the same line: big-parcel grading, utilities and building shells near the airport, and street, utility and redevelopment work on the older grid closer to Main Street. The sections below cover the Mesa rules that most often decide which machine fits and when it can work.",
  ],
  useCaseContext: [
    "In the Gateway Area and the Elliot Road Technology Corridor, the City points to large development sites, redundant Salt River Project power on 69 kV, 230 kV and 500 kV transmission lines, and an overlay that allows buildings up to 150 feet. Those projects lean on excavators, wheel loaders and rollers for pads and underground work, then telehandlers and boom lifts once steel goes up.",
    "Older parts of the city put more of the work inside public streets. Mesa owns its natural gas system, restricts cuts in newer pavement and reviews almost every lane restriction through its Temporary Traffic Control program, so compact excavators, saws and plate compactors sized for a short off-peak window are common picks there.",
    "Across Maricopa County, any dust-generating activity that disturbs 0.1 acre (4,356 square feet) or more needs a county Dust Control Permit, which shapes how grading and site preparation are staged on both kinds of jobs.",
  ],
  featuredEquipment: [
    { slug: "excavator-rental", reason: "Mass excavation and deep utility runs on large Gateway Area parcels." },
    { slug: "wheel-loader-rental", reason: "Moving stockpiles and loading trucks on big industrial pad sites in southeast Mesa." },
    { slug: "compactor-rental", reason: "Trench backfill and pavement replacement under Mesa's trench backfilling policy and standard details." },
    { slug: "mini-excavator-rental", reason: "Potholing and service connections in existing streets, where every pavement cut needs a City permit." },
    { slug: "telehandler-rental", reason: "Placing materials around new industrial, logistics and campus buildings near the airport." },
    { slug: "boom-lift-rental", reason: "Steel, cladding and MEP work on tall industrial shells; check FAA notice rules near both airports." },
  ],
  siteConsiderations: [
    {
      title: "Right-of-way permits",
      text: "Mesa's Engineering and Design Standards require a right-of-way permit for public infrastructure and for non-City improvements within or across public rights-of-way and utility easements. Permits are issued only to contractors licensed by the Arizona Registrar of Contractors with insurance shown on the City's current certificate form, and copies of any other agency's permits must be on file before Mesa issues its own.",
      sources: [sources.mesaEds],
    },
    {
      title: "Pavement cuts in newer streets",
      text: "Every pavement cut, including potholes, needs an approved permit and restoration to City standards. Mesa City Code adds a restoration fee for cutting pavement newer than five years and prohibits cuts in pavement two years old or less except under limited conditions, so check pavement age before planning an open cut.",
      sources: [sources.mesaEds],
    },
    {
      title: "City-owned gas lines",
      text: "Mesa's Energy Resources Department owns and installs the City's natural gas mains and services. Mesa plan sets with underground excavation carry a standard note: when a gas main or service is exposed, call the City to inspect the pipe and coating before the trench is backfilled.",
      sources: [sources.mesaEds],
    },
    {
      title: "Lane restrictions and peak hours",
      text: "Most traffic restrictions need a Temporary Traffic Control (TTC) permit. Restrictions on arterial and collector streets aren't allowed from 6:30 to 8:30 a.m. or 4 to 6 p.m. on weekdays unless TTC staff approve, and a full arterial closure needs at least 10 full calendar days of advance public notice, usually on portable message signs.",
      sources: [sources.mesaTtcPermits, sources.mesaTtcManual],
    },
    {
      title: "Holiday moratorium",
      text: "From November 15 through January 1, restrictions that would interfere with traffic near major shopping areas and transportation hubs on arterial and collector streets are normally denied. The manual's examples include downtown, the Fiesta District, Superstition Springs, Mesa Riverview, Mesa Gateway Airport and Falcon Field.",
      sources: [sources.mesaTtcManual, sources.mesaTtcPermits],
    },
    {
      title: "Construction noise hours",
      text: "Mesa's noise code exempts construction, demolition, drilling and excavation from 6 a.m. to 8 p.m. Monday through Friday; the weekend exemption covers only work at a person's own residence. Separately, state law bars Arizona cities from prohibiting permitted general construction from 5 a.m. to 7 p.m. on business days and 7 a.m. to 7 p.m. on Saturdays between May 1 and October 15. Confirm weekend and early-start plans with the City.",
      sources: [sources.mesaNoise, sources.arsSummerHours],
    },
    {
      title: "Locates, dust and stormwater",
      text: "Arizona law requires excavators to outline the planned dig area in white before requesting a locate, and facility operators have two working days to mark. Maricopa County requires a Dust Control Permit before disturbing 0.1 acre or more, and Mesa projects disturbing one contiguous acre or more must give the City an ADEQ stormwater authorization, waiver or no-discharge certification before construction or right-of-way permits are issued.",
      sources: [sources.arsExcavation, sources.mesaRowGroup, sources.maricopaDustPermit, sources.mesaEds],
    },
    {
      title: "Two airports",
      text: "Mesa Gateway and Falcon Field both sit inside the city. Federal rules require FAA notice for construction or alteration more than 200 feet above ground, or above an imaginary slope that reaches up to 20,000 feet from an airport's runways, so check before raising a crane or tall boom near either field.",
      sources: [sources.mesaTtcManual, sources.faaPart77, sources.faaForm7460],
    },
  ],
  faqs: [
    { question: "Can I cut a newly paved street in Mesa?", answer: "Usually not if the pavement is two years old or less; Mesa City Code prohibits those cuts except under limited conditions. Cuts in pavement newer than five years carry a restoration fee, and every pavement cut, including a pothole, needs a permit." },
    { question: "When can I restrict a lane on a Mesa arterial?", answer: "Outside weekday peak hours of 6:30 to 8:30 a.m. and 4 to 6 p.m., under a Temporary Traffic Control permit. A short single-lane restriction can skip the permit only if it lasts under an hour, stays at least 300 feet from a signalized intersection, avoids peak hours and doesn't happen after dark." },
    { question: "What are construction noise hours in Mesa?", answer: "The noise code exempts construction and excavation from 6 a.m. to 8 p.m. on weekdays. On weekends the exemption applies only to work at a person's own residence; state law separately protects permitted early-morning and Saturday work from May 1 to October 15." },
    { question: "Does Mesa limit road work during the holidays?", answer: "Yes. From November 15 through January 1, restrictions that would slow traffic near major shopping areas and transportation hubs on arterial and collector streets are normally denied, including around downtown, Superstition Springs, Mesa Riverview and both Mesa airports." },
  ],
  heroImage: {
    src: "/images/locations/mesa-az-construction-equipment-rental.webp",
    alt: "Wheel loader and excavator moving desert soil on a graded pad beside a steel building shell in Mesa, Arizona",
  },
  guides: [sitePrepGuide, wheelLoaderGuideLink, trenchSafetyGuideLink, boomLiftGuide],
};

export const tempe: CityEntry = {
  name: "Tempe",
  slug: "tempe",
  region: "the East Valley",
  shortDescription: "Tempe is an East Valley city and home to Arizona State University's main campus.",
  metaDescription:
    "Construction equipment rentals in Tempe, AZ: compact excavators, lifts and telehandlers for infill and campus-area work, plus Tempe work-hour, haul and permit rules.",
  localIntro: [
    "Tempe sits between Phoenix and Mesa and is home to Arizona State University's main campus. Much of its equipment work happens on occupied blocks beside homes, campus buildings and busy streets, where City rules on work hours, hauling and right-of-way permits set the schedule.",
    "Plan the permits and the delivery along with the machine. The sections below summarize what Tempe's codes and permit pages say about each.",
  ],
  useCaseContext: [
    "Tempe's construction-hour code is organized around distance from homes. Its tightest limits apply in or within 500 feet of a residential zone, start times shift with the season, and concrete pours may begin earlier than other work. Anything outside the allowed hours needs a written letter of authorization, requested at least four working days ahead, with notices delivered to every resident and business within 500 feet at least 48 hours before the work.",
    "Getting machines and spoil in and out is regulated too. Hauling construction waste fill or excavation material on City right-of-way takes a special haul permit, and loads over 80,000 pounds, 65 feet long, 8 feet 6 inches wide or 13 feet 6 inches high need an oversize/overweight permit; both requests are due at least five working days ahead. That matters when a large excavator or loader arrives on a lowboy.",
    "For tight infill and campus-area jobs, mini excavators, skid steers, scissor lifts and telehandlers are common picks. On larger redevelopment sites, Maricopa County's Dust Control Permit applies once 0.1 acre or more is disturbed.",
  ],
  featuredEquipment: [
    { slug: "mini-excavator-rental", reason: "Trenching, potholing and utility work under Tempe's separate right-of-way permit types." },
    { slug: "skid-steer-rental", reason: "Cleanup and spoil loading that has to follow a haul permit's route and conditions." },
    { slug: "scissor-lift-rental", reason: "Interior fit-outs and renovations in downtown and campus-area buildings." },
    { slug: "telehandler-rental", reason: "Placing materials on multistory infill sites with little room to stage." },
    { slug: "concrete-equipment-rental", reason: "Early-start pours allowed by Tempe's hour rules, plus saw cutting for pavement restoration." },
    { slug: "compactor-rental", reason: "Trench backfill to the Tempe Supplement to the MAG specifications." },
  ],
  siteConsiderations: [
    {
      title: "Right-of-way permit types",
      text: "Tempe takes separate online applications for utility permits, right-of-way trenching permits, pothole permits, encroachment permits and special use permits. Construction in the right-of-way follows the latest MAG Uniform Standard Specifications and Details, the City of Tempe Supplement and the Tempe Traffic Barricade Manual.",
      sources: [sources.tempeRowPermits, sources.tempeEngFees],
    },
    {
      title: "Permit life and as-builts",
      text: "Tempe engineering permits are valid for one year from issuance. As-builts and an approved final inspection are due within that year or the permits expire, and extensions are available for a fee.",
      sources: [sources.tempeEngFees],
    },
    {
      title: "Work hours",
      text: "Tempe City Code sec. 20-8 limits outside construction and the operation of construction equipment to set hours unless the City authorizes other times in writing. Work must stop by 7 p.m. On Saturdays, Sundays and holidays it can't start before 7 a.m. (6 a.m. for concrete). Weekday start times depend on the season and on distance from residential zones, so confirm the current window with the City before scheduling an early start.",
      sources: [sources.tempeOffHours, sources.tempeNoiseCode],
    },
    {
      title: "Off-hours authorization",
      text: "Requests to work outside the allowed hours go to Neighborhood Services at least four working days ahead. The application asks for a map of everything within 500 feet of the work zone, a description of the work (jackhammering, saw cutting, backup alarms and so on), mitigation measures and a copy of the notice that goes to every resident and business in that zone 48 hours ahead.",
      sources: [sources.tempeOffHours, sources.tempeStreetPermits],
    },
    {
      title: "Barricades and traffic control",
      text: "Barricade companies need an annual Tempe barricading permit, which requires ATSSA certification for designers, field supervisors, foremen and operations managers, before they can submit traffic control plan permit applications. Build that company's lead time into any job that needs a lane or sidewalk.",
      sources: [sources.tempeStreetPermits],
    },
    {
      title: "Haul permit conditions",
      text: "A haul permit can designate routes, haul hours or days, access points to the right-of-way and traffic control such as barricades or flaggers. The permittee is responsible for removing spilled fill or excavation material from streets and sidewalks.",
      sources: [sources.tempeStreetPermits],
    },
    {
      title: "Newer pavement",
      text: "Tempe's pavement management program aims to avoid cutting new or newly overlaid streets. When a cut can't be avoided, the City's fee schedule adds a surcharge for new or resurfaced pavement less than seven years old, with a higher rate under three years, and Engineering publishes a pavement cut restriction map and pavement restoration policy.",
      sources: [sources.tempeEngFees, sources.tempeUtilityPermits],
    },
    {
      title: "Rail right-of-way",
      text: "Work inside Valley Metro rail right-of-way needs an access permit request submitted by 3 p.m. Tuesday the week before, Track Access Training and attendance at the weekly Thursday Track Allocation meeting, with a new request each week. Questions about boring or excavation near Valley Metro infrastructure go to its utility group.",
      sources: [sources.valleyMetroAccess],
    },
    {
      title: "Locates and dust",
      text: "Arizona law requires white-lining the dig area before a locate request, and marks stay valid for 15 working days. Maricopa County requires a Dust Control Permit before disturbing 0.1 acre or more.",
      sources: [sources.arsExcavation, sources.maricopaDustPermit],
    },
  ],
  faqs: [
    { question: "Can I start construction before 7 a.m. in Tempe?", answer: "Sometimes. Concrete pours can start earlier than other work, and weekday start times depend on the season and on distance from homes. On weekends and holidays, work can't start before 7 a.m. (6 a.m. for concrete) without a letter of authorization requested at least four working days ahead." },
    { question: "Do I need a permit to haul dirt from a Tempe site?", answer: "Hauling construction waste fill or excavation material on City right-of-way takes a special haul permit. Submit the application, a route map and a certificate of insurance at least five working days before you need it." },
    { question: "When does an equipment delivery need an oversize permit in Tempe?", answer: "When the load is over 80,000 pounds, 65 feet long, 8 feet 6 inches wide or 13 feet 6 inches high, or has a front or rear extension. Requests are due at least five working days ahead." },
    { question: "How long is a Tempe engineering permit good for?", answer: "One year from issuance. As-builts and an approved final inspection are due within that year, or the permit expires." },
  ],
  heroImage: {
    src: "/images/locations/tempe-az-construction-equipment-rental.webp",
    alt: "Mini excavator digging a shallow trench beside a telehandler carrying lumber on a tight infill lot in Tempe, Arizona",
  },
  guides: [compactGuide, scissorLiftGuideLink, telehandlerForkliftGuideLink, concreteGuideLink],
};

export const fortCollins: CityEntry = {
  name: "Fort Collins",
  slug: "fort-collins",
  nearbyArea: "Cheyenne is about 45 miles north on I-25. For a job toward the state line, also compare [rental companies in Southeast Wyoming](/locations/wyoming/southeast-wyoming) and ask whether they deliver into Colorado.",
  region: "Northern Colorado",
  shortDescription: "Fort Collins is a Northern Colorado city and home to Colorado State University.",
  metaDescription:
    "Construction equipment rentals in Fort Collins, CO: excavators, skid steers and loaders, plus City excavation and encroachment permits, dust rules and C&D recycling.",
  localIntro: [
    "Fort Collins, home to Colorado State University, puts several everyday parts of an equipment job under City rules. A dumpster or pallet of material set in the street needs a permit, any cut or bore in City right-of-way needs another, and construction debris such as concrete, metal and clean wood has to be recycled.",
    "Those rules affect what you rent and how you stage it. Here is what the City's engineering and code compliance pages require before machines arrive.",
  ],
  useCaseContext: [
    "New public infrastructure starts with a Development Construction Permit. Building or modifying water or sewer mains, public streets, sidewalks or drainage facilities requires one, and grading and utility work can't begin until it's issued. Smaller jobs in existing streets run on Engineering's right-of-way permits instead, and the contractor doing the cutting needs a City Right-of-Way Contractor's License for that category of work.",
    "Dust gets as much attention as digging. Construction dust must stay on the property, sites larger than five acres keep a Dust Prevention and Control Plan on site, and crews are expected to stop work when wind exceeds 30 miles per hour. That favors planning water, covered hauling and stockpile locations along with the excavator or loader.",
    "Disposal planning matters too. Concrete and aggregates, metal, untreated wood and cardboard from construction and demolition are on the City's required-recycling list, so demolition and site-clearing jobs may need to pair a skid steer or loader with separate containers for each material.",
  ],
  featuredEquipment: [
    { slug: "mini-excavator-rental", reason: "Service work and short street cuts under an Engineering excavation permit." },
    { slug: "skid-steer-rental", reason: "Sorting concrete, metal and clean wood into separate piles for required recycling." },
    { slug: "excavator-rental", reason: "Grading and utility work that starts once a Development Construction Permit is issued." },
    { slug: "wheel-loader-rental", reason: "Managing stockpiles that have to sit well back from property lines on larger sites." },
    { slug: "compactor-rental", reason: "Backfill and subgrade for public streets and sidewalks built to City standards." },
    { slug: "trencher-rental", reason: "Utility runs on development sites, coordinated with 811 positive response before digging." },
  ],
  siteConsiderations: [
    {
      title: "Excavation permits and contractor licensing",
      text: "Fort Collins requires an Engineering Excavation Permit any time cutting is done in City right-of-way, including sidewalks, boring and street cuts. Applications include a site plan, and the contractor must hold a valid City Right-of-Way Contractor's License for that work category. Sidewalk and driveway approach work has its own permit with the same license requirement.",
      sources: [sources.fortCollinsEngPermits],
    },
    {
      title: "Equipment and materials in the street",
      text: "Storing equipment or material, or doing any work, in public right-of-way needs a permit. An Encroachment Permit covers obstructions such as dumpsters, storage units and landscaping material, and a separate Stockpiling Permit allows temporary storage of suitable fill for future construction use.",
      sources: [sources.fortCollinsEngPermits],
    },
    {
      title: "Development Construction Permit",
      text: "A Development Construction Permit is required before any work that builds or modifies public infrastructure: water or sewer mains, public streets or sidewalks, and public drainage facilities. Grading and utility work can't begin until it's issued, and projects with public infrastructure need Engineering inspections.",
      sources: [sources.fortCollinsEngPermits],
    },
    {
      title: "Oversize equipment moves",
      text: "Vehicles exceeding legal size or weight limits on City streets, including large equipment loads, need an Oversized Vehicle Permit from Engineering.",
      sources: [sources.fortCollinsEngPermits],
    },
    {
      title: "Construction noise",
      text: "Construction noise is allowed from 7 a.m. to 8 p.m. unless a variance is granted. Complaints go to Code Compliance, which also has an environmental inspector focused on construction sites, waste and air quality.",
      sources: [sources.fortCollinsCodeCompliance],
    },
    {
      title: "Dust control",
      text: "Dust from construction or landscaping must not leave the property, and sites larger than five acres must keep a Dust Prevention and Control Plan on site. Required measures include covering trucks hauling dirt or debris, reducing speeds on unpaved roads, minimizing excavator bucket drop height, stopping work when wind exceeds 30 mph, restricting site access and keeping stockpiles back from property lines by ten times the pile height.",
      sources: [sources.fortCollinsCodeCompliance],
    },
    {
      title: "Required recycling and idling",
      text: "Construction and demolition debris, including aggregates and concrete, metal, untreated wood and cardboard, is on the City's required-recycling list. Trucks over 14,000 pounds may not idle for more than five minutes.",
      sources: [sources.fortCollinsCodeCompliance],
    },
    {
      title: "Colorado 811",
      text: "Colorado law requires a locate request at least two business days, not counting the day of notice, before excavation or demolition, and Colorado 811 advises allowing three full business days. Premark the dig area with white paint, flags or stakes, have each excavating company get its own ticket, and check for positive response before digging. Private lines aren't located through 811.",
      sources: [sources.colorado811Excavators, sources.fortCollinsEngPermits],
    },
  ],
  faqs: [
    { question: "Do I need a permit to put a dumpster in a Fort Collins street?", answer: "Yes. Dumpsters, storage units and landscaping material placed in City right-of-way need an Encroachment Permit from Engineering, with a site plan, map or sketch showing the location." },
    { question: "Who can cut or bore in Fort Collins right-of-way?", answer: "A contractor with a valid City Right-of-Way Contractor's License for that category of work, under an Engineering Excavation Permit. That covers sidewalk cuts, boring and street cuts." },
    { question: "What are construction noise hours in Fort Collins?", answer: "Construction noise is allowed from 7 a.m. to 8 p.m. unless the City grants a variance." },
    { question: "Does construction debris have to be recycled in Fort Collins?", answer: "Aggregates and concrete, metal, untreated wood and cardboard from construction and demolition are on the City's required-recycling list, so plan separate loads or containers for them." },
  ],
  heroImage: {
    src: "/images/locations/fort-collins-co-construction-equipment-rental.webp",
    alt: "Mini excavator and compact track loader beside sorted concrete and lumber piles on a jobsite in Fort Collins, Colorado",
  },
  guides: [sitePrepGuide, compactGuide, wheelLoaderGuideLink, trenchSafetyGuideLink],
};

// Batch 9 (2026-11-19): next uncovered DFW cities below Farmers Branch by 2020 Census.
const trencherGuideLink: CityGuideLink = {
  slug: "how-to-choose-a-trencher",
  reason: "Walk-behind, ride-on or mini excavator: match the machine to trench depth, width and ground.",
};

export const midlothian: CityEntry = {
  name: "Midlothian",
  slug: "midlothian",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Midlothian is in northwest Ellis County on U.S. Highway 287, about nine miles northwest of Waxahachie.",
  metaDescription:
    "Construction equipment rentals in Midlothian, TX: excavators, loaders and compactors for Eagle Ford clay and escarpment sites, plus City ROW work hours.",
  localIntro: [
    "Midlothian sits in northwest Ellis County on U.S. Highway 287, nine miles northwest of Waxahachie. The City places it near the county's highest ground, atop the Austin Escarpment, a chalk ridge running northeast to southwest whose limestone drew three cement plants. The Handbook of Texas notes the town once called itself the \"Cement Capitol of Texas.\"",
    "That geology shapes earthwork here more than in most DFW suburbs. The City treats the Eagle Ford shale clay west of the escarpment as a heave and settlement risk, and the escarpment slope itself is largely a no-build zone. The sections below cover those rules and the City's right-of-way hours.",
  ],
  useCaseContext: [
    "Ordinance 2010-28 says the western part of the city is underlain by expansive clay derived from Eagle Ford Group shale, and that utility backfill made from those soils has settled significantly. Development there needs a geotechnical report, remedial earthwork designed to keep potential heave under two inches beneath homes and four inches beneath roads, and at least 8 inches of stabilized subgrade under paving.",
    "Compaction sits at the center of most rentals as a result: excavators for utility trenches wide enough to compact and test in, rollers and rammers for clay fill placed in roughly 8-inch lifts, and loaders for moving and moisture-conditioning fill. The developer's geotechnical firm tests each 8-inch lift at one test per 5,000 square feet of mass fill and one per 100 linear feet of utility trench.",
    "In existing streets, the right-of-way ordinance sets short weekday hours, keeps excavation off major thoroughfares at rush hour and limits how much open trench a crew can leave at sunset.",
  ],
  featuredEquipment: [
    { slug: "excavator-rental", reason: "Utility trenches dug wide enough for mechanical compaction and testing under the Eagle Ford standards." },
    { slug: "compactor-rental", reason: "Clay fill and trench backfill in about 8-inch lifts, compacted wet of optimum." },
    { slug: "wheel-loader-rental", reason: "Moving and moisture-conditioning clay during remedial earthwork on new subdivisions." },
    { slug: "mini-excavator-rental", reason: "Service connections in City streets inside the 7 a.m.-to-sundown weekday window." },
    { slug: "concrete-equipment-rental", reason: "Saw cuts for perpendicular street excavations and full-panel pavement repairs." },
    { slug: "skid-steer-rental", reason: "Clearing surplus spoil and rubble from the street within one working day." },
  ],
  siteConsiderations: [
    {
      title: "Eagle Ford clay standards",
      text: "Ordinance 2010-28 applies to development in the City and its extraterritorial jurisdiction where the Eagle Ford Group underlies the site; an attached map shows the approximate Austin Chalk and Eagle Ford contact. A geotechnical investigation is required, with borings at 250-foot spacing or on a 200-foot grid to at least 20 feet below finished subgrade. Remedial earthwork can mean excavating and recompacting clay at elevated moisture, pressure injection, or replacing part of the active clay, and the design engineer confirms the result to the City by letter.",
      sources: [sources.midlothianEagleFord],
    },
    {
      title: "Utility trenches and backfill in clay",
      text: "In the special standards area, utilities must be excavated so the backfill can be mechanically compacted, tested and inspected, with sidewalls sloped at 1:1 or flatter where space allows. Vertical sidewalls are generally not allowed unless space dictates; trench boxes and shoring are then permitted with special provisions for testing during placement, and test pits dug after backfilling are not accepted. Utility fill less than 10 feet deep is generally compacted to 93 to 98% of standard Proctor (ASTM D 698) at 1 to 4 points above optimum moisture.",
      sources: [sources.midlothianEagleFord, sources.oshaTrenching],
    },
    {
      title: "The Escarpment Zone",
      text: "Midlothian's Escarpment Development Regulations define a corridor along the contact between the Austin chalk and the Eagle Ford shale: the greater of 125 feet above the contact or 35 feet beyond the crest, and the greater of 85 feet below it or 35 feet beyond the toe. Inside the zone, construction, clearing of natural vegetation, excavation, storage, filling and dumping are prohibited except for listed exemptions or under an approved Escarpment Development Plan, which needs an engineer's grading plan and a sealed slope stability analysis. Check the zone before staging machines or stockpiling spoil on a slope.",
      sources: [sources.midlothianEscarpment, sources.midlothianEngOrdinances, sources.midlothianHistory, sources.tshaMidlothian],
    },
    {
      title: "ROW excavation hours",
      text: "Under Ordinance 2019-02, excavation and boring in the right-of-way run from 7 a.m. to 30 minutes before sundown, Monday through Friday, and never on City holidays. Other inspected work keeps the same hours; Saturday work needs the right-of-way manager's approval and notice by noon on the Thursday before. Excavation and boring are barred from 7 to 9 a.m. and 4 to 6 p.m. on major arterials unless authorized, and no excavation is allowed within 50 feet of a City-owned utility line from 5 p.m. to 7 a.m. Monday through Thursday or from noon Friday to 7 a.m. Monday.",
      sources: [sources.midlothianRow],
    },
    {
      title: "Lane closures and open trench",
      text: "Thoroughfare lane closures follow the TMUTCD with a lane closure exhibit, may need arrow or message boards, and are not allowed on weekdays from 6:30 to 9 a.m. or 3:30 to 7 p.m. Every roadway reopens by sunset, and police and fire get 24 hours' notice. Crews may not open more trench than they can backfill before sunset that workday, or run trench more than 200 feet ahead of the pipe without written consent, and surplus material and rubble leave the street within one working day.",
      sources: [sources.midlothianRow],
    },
    {
      title: "Backfill and pavement repair",
      text: "Tell the right-of-way manager at least one hour before permanent backfill starts, remove standing water and mud first, and compact backfill to 95% of standard Proctor (ASTM D698) at minus 2 to plus 4 points of optimum moisture. Street cuts should be perpendicular; other cuts need full-panel, curb-to-curb repair. Final pavement repairs are due within 7 days on major thoroughfares and 30 days on residential, local and alley streets, and the work carries a two-year warranty. Public Works asks diggers to contact Texas811 at least two days ahead.",
      sources: [sources.midlothianRow, sources.midlothianPublicWorks, sources.texas811],
    },
  ],
  faqs: [
    { question: "What are right-of-way excavation hours in Midlothian?", answer: "7 a.m. to 30 minutes before sundown, Monday through Friday, with no excavation or boring on City holidays. Saturday inspected work needs the right-of-way manager's approval and notice by noon Thursday." },
    { question: "What is Midlothian's Eagle Ford ordinance?", answer: "Ordinance 2010-28 sets special design and construction standards where Eagle Ford shale clay underlies the City and its ETJ: a geotechnical report, remedial earthwork to limit heave, utility backfill compacted and tested in lifts, and at least 8 inches of stabilized subgrade under paving." },
    { question: "Can I dig on the Midlothian escarpment?", answer: "Generally not. The Escarpment Zone along the Austin chalk and Eagle Ford shale contact is a no-build area for construction, clearing, excavation, filling and storage, except for listed exemptions or an approved Escarpment Development Plan." },
    { question: "When can Midlothian thoroughfare lanes be closed?", answer: "Not on weekdays from 6:30 to 9 a.m. or 3:30 to 7 p.m., except in emergencies. Closures follow the TMUTCD, need a lane closure exhibit and 24 hours' notice to police and fire, and all roads reopen by sunset." },
  ],
  nearbyCities: ["waxahachie", "cedar-hill", "mansfield", "grand-prairie", "cleburne", "ennis", "red-oak", "dallas"],
  heroImage: {
    src: "/images/locations/midlothian-tx-construction-equipment-rental.webp",
    alt: "Excavator and padfoot roller compacting clay fill in a utility trench on a new tract in Midlothian, Texas",
  },
  guides: [trenchSafetyGuideLink, compactionGuideLink, sitePrepGuide],
};

export const cleburne: CityEntry = {
  name: "Cleburne",
  slug: "cleburne",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Cleburne is the Johnson County seat on U.S. Highway 67, about thirty miles south of Fort Worth.",
  metaDescription:
    "Construction equipment rentals in Cleburne, TX: mini excavators, trenchers and compactors for utility and street work, plus City work hours and ROW cut rules.",
  localIntro: [
    "Cleburne is the Johnson County seat on U.S. Highway 67, about thirty miles south of Fort Worth. The Handbook of Texas traces its growth to the railroads, above all the Santa Fe central machine shops built in 1898 and 1899, and later to its proximity to Dallas–Fort Worth.",
    "Equipment work splits two ways: public water, sewer and paving built for development, which City inspectors check against NCTCOG specifications, and franchise utility work in existing streets and easements under the right-of-way chapter of the City Code.",
  ],
  useCaseContext: [
    "For public infrastructure, Cleburne publishes one set of working hours that includes Saturdays, and expects contractors to keep roads passable, keep access to drives and entrances open and let mail delivery and sanitation service continue during and after working hours. Residents and businesses get 24 hours' notice before water shut-offs, driveway or alley closures and access limits.",
    "In existing streets, the City Code favors boring over open cuts. Concrete streets and driveways are bored, newly built or resurfaced asphalt streets are off-limits to cuts for 60 months, and settlement over a trench during the two-year maintenance period comes back to the permittee.",
    "That points to compact machines that dig bore pits and tie-ins without wide surface damage, compactors that keep backfill from settling, and concrete tools for driveway and sidewalk restoration.",
  ],
  featuredEquipment: [
    { slug: "mini-excavator-rental", reason: "Bore pits and service tie-ins where concrete streets and driveways must be bored, not cut." },
    { slug: "compactor-rental", reason: "Backfill that holds through the two-year maintenance period without settling." },
    { slug: "trencher-rental", reason: "Shallow conduit and irrigation runs outside pavement, with damaged irrigation repaired the same day." },
    { slug: "excavator-rental", reason: "Water and sewer mains for development, inspected against NCTCOG specifications." },
    { slug: "concrete-equipment-rental", reason: "Sidewalk and driveway restoration, including school-route sidewalks kept open on school days." },
    { slug: "skid-steer-rental", reason: "Final grading and seedbed prep to reach 70% vegetative cover before Final Acceptance." },
  ],
  siteConsiderations: [
    {
      title: "Working hours and weekend notice",
      text: "For public infrastructure construction, Cleburne's approved working hours are 7 a.m. to 7 p.m. Monday through Friday and 8 a.m. to 6 p.m. on Saturday, with no work on Sundays or City holidays; the holiday list includes the day after Thanksgiving and Christmas Eve. Construction inspectors work 7 a.m. to 4 p.m. on weekdays. Saturday work and weekend ROW permit work both need written notice to the City in advance.",
      sources: [sources.cleburneConstruction, sources.cleburneRowCode],
    },
    {
      title: "ROW permits",
      text: "A right-of-way permit is required to disturb, excavate, block, obstruct or tamper with a City road, right-of-way or easement, or to place construction or other material there. Applications go through the City's Cityworks portal with a certificate of insurance. Keep the permit and accepted plans on site, and set TMUTCD barricades, warning signs and warning lights at open cuts and spoil.",
      sources: [sources.cleburneRow, sources.cleburneRowCode],
    },
    {
      title: "Bore, don't cut",
      text: "Code sec. 157.08 requires concrete driveways and streets to be bored rather than open cut; the Director can grant an exception, for example when the street is due for reconstruction within two years. No pavement cuts are allowed in newly constructed, reconstructed or resurfaced (more than one inch) asphalt streets for 60 months after the street work, except under listed criteria, and the Director may require trenchless methods.",
      sources: [sources.cleburneRowCode],
    },
    {
      title: "Restoration and the two-year maintenance period",
      text: "Temporary restoration may stay no more than ten business days after a repair or installation unless the Director extends it. ROW work carries a two-year maintenance period; if backfill settles one-half inch or more within any three feet, the permittee starts repairs within ten days of notice. Excavated material may not enter water or wastewater mains, drainage facilities or natural drainage features.",
      sources: [sources.cleburneRowCode],
    },
    {
      title: "Access, sidewalks and school routes",
      text: "If a street or alley is fully closed, adjacent properties need reasonable alternative access at all times. A sidewalk closed longer than one day needs a pedestrian alternative, and sidewalks designated as school routes stay open on school days unless an alternative at least 36 inches wide is in place before work starts. Notify adjacent owners before altering trees or shrubs in the ROW.",
      sources: [sources.cleburneRowCode, sources.cleburneConstruction],
    },
    {
      title: "Water lines, waterways and final acceptance",
      text: "Give the construction inspector 48 hours' notice before work near water or sewer mains that sit close to waterways or to storm drains that drain to them, with de-chlorination in place first, and don't operate water valves. City water during construction comes through a temporary construction meter. Disturbed ROW needs at least 70% vegetative cover before Final Acceptance. Contact the City and Texas811 before excavating.",
      sources: [sources.cleburneConstruction, sources.texas811],
    },
  ],
  faqs: [
    { question: "What are construction working hours in Cleburne?", answer: "For public infrastructure work, 7 a.m. to 7 p.m. Monday through Friday and 8 a.m. to 6 p.m. Saturday, with no work on Sundays or City holidays. Saturday work needs written advance notice to the construction inspector." },
    { question: "Can I open-cut a concrete street or driveway in Cleburne?", answer: "Generally no. City Code requires concrete driveways and streets to be bored rather than open cut. The Director can grant an exception, such as when the street will be reconstructed within two years." },
    { question: "How long are new asphalt streets protected from cuts in Cleburne?", answer: "60 months after the street is newly built, reconstructed or resurfaced more than one inch, unless the Director grants an exception under the Code's listed criteria." },
    { question: "How long is a Cleburne ROW repair under warranty?", answer: "Two years. If backfill settles one-half inch or more within three feet during that period, the permittee must begin repairs within ten days of the City's notice." },
  ],
  nearbyCities: ["burleson", "mansfield", "midlothian", "fort-worth", "dallas"],
  heroImage: {
    src: "/images/locations/cleburne-tx-construction-equipment-rental.webp",
    alt: "Mini excavator digging a bore pit beside the curb of a tree-lined street in an older Cleburne, Texas neighborhood",
  },
  guides: [utilityLocatesGuideLink, compactionGuideLink, trencherGuideLink],
};

export const southlake: CityEntry = {
  name: "Southlake",
  slug: "southlake",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Southlake is a Tarrant County city on State Highway 114 and Farm-to-Market Roads 1709 and 1938.",
  metaDescription:
    "Construction equipment rentals in Southlake, TX: mini excavators, trenchers and skid steers for septic-to-sewer and site work, plus tree protection and ROW rules.",
  localIntro: [
    "Southlake is a Tarrant County city whose main roads include State Highway 114 and Farm-to-Market Roads 1709 and 1938. All three are state highways, so driveway and utility work along them can need a TxDOT permit on top of City approval.",
    "Much of the equipment work is residential and small commercial: grading lots that still have protected trees, converting older homes from septic systems to City sewer, and franchise utility work in easements and the right-of-way. Southlake's rules concentrate on what has to happen before the first bucket of dirt moves.",
  ],
  useCaseContext: [
    "Southlake requires a Tree Protection Permit for any site with existing trees, and protection fencing at the drip line has to be in place before grading starts. A Grading 'Earth Disturbance' Permit can be issued ahead of the building permit, but only with the tree permit and a tree survey.",
    "Where City sewer is available, homeowners can convert from septic. A licensed plumber connects the house to the sewer from the property line, and the old tank is pumped, broken at top and bottom, collapsed and backfilled before the City inspects. That is mini excavator, compact trencher and skid steer work on finished residential lots.",
    "Work in public right-of-way and easements starts with a Texas811 ticket that the City's ROW Inspector reviews; crews begin after the inspector's approval email.",
  ],
  featuredEquipment: [
    { slug: "mini-excavator-rental", reason: "Sewer service connections and collapsing abandoned septic tanks on finished lots." },
    { slug: "trencher-rental", reason: "Long, narrow service-line runs from the property line to the house on septic-to-sewer conversions." },
    { slug: "skid-steer-rental", reason: "Backfilling collapsed tanks and restoring lawns, irrigation and grades afterward." },
    { slug: "compactor-rental", reason: "Backfill over service lines and abandoned tanks before the City inspection." },
    { slug: "excavator-rental", reason: "Water, sewer and storm work on commercial sites under Public Works-approved civil plans." },
    { slug: "concrete-equipment-rental", reason: "Driveway approaches built 6 inches thick with No. 3 bars at 18 inches, inspected before the pour." },
  ],
  siteConsiderations: [
    {
      title: "Tree protection before grading",
      text: "A Tree Protection Permit is required for any site with existing trees. Protected trees are fenced at the outer limit of the drip line, with at least one tree preservation sign for every 20 feet of fencing, and all tree protection must be installed before grading or construction begins and kept up for the whole job. Inspections can be canceled or citations issued until it is in place.",
      sources: [sources.southlakeCommercialGuidelines],
    },
    {
      title: "Earth Disturbance permit and erosion control",
      text: "No demolition, grading or other construction may begin until a building permit is issued, though a Grading 'Earth Disturbance' Permit can be requested earlier with a tree survey and Tree Protection Permit; it must be posted where the public can see it. Erosion control goes in before construction, follows the NCTCOG iSWM manual and the site SWPPP, and is maintained throughout the project.",
      sources: [sources.southlakeCommercialGuidelines, sources.tceqConstructionStormwater],
    },
    {
      title: "Construction hours",
      text: "By ordinance, construction is allowed from 7 a.m. to 9 p.m. Monday through Saturday. On Sundays, only work that does not create noise audible at the property line is permitted. The Police Department handles variances.",
      sources: [sources.southlakeCommercialGuidelines],
    },
    {
      title: "ROW and easement inspections",
      text: "The City says public ROW typically extends about 9.5 feet behind the back of curb. Any construction or maintenance in ROW or utility easements needs a Texas811 locate request, which the City's ROW Inspector reviews before emailing approval or asking for more information; keep that email to show on site. If you need City record drawings of the lines first, allow up to 15 business days for the records request.",
      sources: [sources.southlakeRowInspections, sources.utilitiesCode251],
    },
    {
      title: "Franchise utility permits, lane closures and state roads",
      text: "Franchise utility work in the ROW, including road bores, uses the City's ROW permit with plans, a certificate of insurance and a MUTCD traffic control plan where traffic is affected. Approved lane closures run only from 9 a.m. to 3 p.m., with at least two business days' notice so the public can be told, and the permit is void if construction isn't finished within 30 days of approval. Attach a TxDOT permit for work on FM 1709, FM 1938 or SH 114, and repair any irrigation the work damages.",
      sources: [sources.southlakeRowPermit],
    },
    {
      title: "Septic-to-sewer conversions",
      text: "Before converting, Public Works makes a site visit to confirm sewer is available. After the house is connected, a licensed pumper empties the septic tank, the top and bottom are broken, the tank is collapsed and the area backfilled, and the plumber calls the City to inspect the new connection and the inoperative tank. The homeowner notifies Tarrant County Public Health of the conversion.",
      sources: [sources.southlakeSepticToSewer, sources.southlakeSepticAbandon],
    },
  ],
  faqs: [
    { question: "What are construction hours in Southlake?", answer: "7 a.m. to 9 p.m. Monday through Saturday. On Sundays, only work that isn't audible at the property line is allowed. Variances go through the Police Department." },
    { question: "Do I need tree protection before grading in Southlake?", answer: "Yes, on any site with existing trees. A Tree Protection Permit is required, and drip-line fencing and tree preservation signs must be installed before any grading or construction." },
    { question: "When can a Southlake lane be closed for utility work?", answer: "Approved lane closures can run only from 9 a.m. to 3 p.m., with at least two business days' notice so the public can be notified." },
    { question: "How is a septic tank abandoned in Southlake?", answer: "After the house is connected to City sewer, a licensed pumper empties the tank, its top and bottom are broken, and it is collapsed and backfilled. The City then inspects the connection and the tank." },
  ],
  nearbyCities: ["grapevine", "keller", "flower-mound", "colleyville", "fort-worth", "roanoke", "dallas"],
  heroImage: {
    src: "/images/locations/southlake-tx-construction-equipment-rental.webp",
    alt: "Walk-behind trencher in a fresh trench past orange tree-protection fencing on a wooded lot in Southlake, Texas",
  },
  guides: [trencherGuideLink, utilityLocatesGuideLink, sitePrepGuide],
};

export const weatherford: CityEntry = {
  name: "Weatherford",
  slug: "weatherford",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Weatherford is the Parker County seat at U.S. Highways 180 and 80, about thirty miles west of Fort Worth.",
  metaDescription:
    "Construction equipment rentals in Weatherford, TX: excavators, compactors and boom lifts for utility and site work, plus City ROW hours and boring limits.",
  localIntro: [
    "Weatherford is the Parker County seat, at the junction of U.S. Highways 180 and 80 about thirty miles west of Fort Worth, with Interstate 20 along its southern edge. The Handbook of Texas places it on the crest of the divide between the Trinity and Brazos valleys.",
    "The City runs its own electric utility alongside water and sewer, and its right-of-way rules protect that infrastructure directly, including limits on where crews may bore. Grading of any size needs a City permit.",
  ],
  useCaseContext: [
    "Weatherford's Engineering Design and Construction Manual says no one may fill, grade, excavate or otherwise disturb the surface of real property in the City without a Grading or Site Development Permit, and that required drainage systems such as detention ponds are built before any other facilities. Roadway geotechnical borings go to 20 feet or to competent rock, and heavily treed areas can need extra borings.",
    "In the right-of-way, directional boring along City water and sewer mains 12 inches or larger is prohibited unless waived, so some installations go in by open excavation. Holes on state highways, farm-to-market roads and City collectors and arterials must be covered with at least asphalt within 24 hours.",
    "That favors excavators and compactors for open-cut utility work, skid steers for site grading, and lift work planned around overhead distribution lines.",
  ],
  featuredEquipment: [
    { slug: "excavator-rental", reason: "Open excavation where boring along 12-inch and larger water and sewer mains isn't allowed." },
    { slug: "mini-excavator-rental", reason: "Service lines and short ROW cuts that must be covered within 24 hours on busy roads." },
    { slug: "compactor-rental", reason: "Trench backfill and street repairs finished within the 14-day permanent repair window." },
    { slug: "skid-steer-rental", reason: "Detention pond and lot grading done first under a Grading or Site Development Permit." },
    { slug: "concrete-equipment-rental", reason: "Curb cuts and drive approaches, which need a City permit before any cut is made." },
    { slug: "boom-lift-rental", reason: "Work near overhead lines from Weatherford Electric and other providers, within Texas clearance law." },
  ],
  siteConsiderations: [
    {
      title: "Grading or site development permit",
      text: "The Engineering Design and Construction Manual bars anyone from filling, grading, excavating or otherwise disturbing the surface of real property in the City without a Grading or Site Development Permit from the City Engineer, and owners may not knowingly let others do it. Erosion and sediment controls apply to any of that work, and required drainage systems, including detention ponds that protect neighboring properties, are built before any other facilities.",
      sources: [sources.weatherfordEdcm],
    },
    {
      title: "ROW work hours and lane closures",
      text: "Under the City's ROW chapter, work in public rights-of-way is limited to 7 a.m. to 7 p.m. Monday through Friday, and directional boring is allowed only in those hours. Saturday or other off-hours work needs the Director's advance approval, and only emergencies are worked on Sundays and holidays. Lane closures on major thoroughfares are limited to 9 a.m. to 6 p.m. unless approved and may need arrow boards; work that blocks a street, alley or sidewalk for more than two hours needs an approved TMUTCD traffic control plan.",
      sources: [sources.weatherfordRow],
    },
    {
      title: "No-boring zones along large mains",
      text: "No one may directionally bore longitudinally or vertically with City water and sewer mains 12 inches or larger unless the Director of Utilities waives the rule in writing; those facilities go in by open excavation. The City's mapping identifies the mains, and the owner is responsible for using it in design. Where boring is allowed, the locator marks the bore at each stem with a paint dot, and its depth at least every other stem, as the bore progresses.",
      sources: [sources.weatherfordRow],
    },
    {
      title: "Closing excavations",
      text: "Holes, trenches and excavations in high traffic areas, meaning state highways, farm-to-market and ranch roads and collectors or arterials on the Thoroughfare Plan, must be covered with at least asphalt within 24 hours. Temporary repairs are acceptable within 48 hours, and permanent repairs everywhere are due within 14 days. Notify the Director 24 hours before ROW construction starts, with erosion control, signs, cones and barricades in place before work begins.",
      sources: [sources.weatherfordRow],
    },
    {
      title: "Locating utilities and electric providers",
      text: "On design projects, the manual requires subsurface utility engineering: records and surface surveys (Quality Levels D and C) on every project, and geophysical designation or exposure (Levels B and A) where utilities are congested or a gas line is crossed. Electric service may come from Weatherford Electric, Oncor or Tri-County Electric Co-op, so confirm the provider before work near lines; Texas law keeps equipment at least 6 feet from lines over 600 volts unless protections are arranged. Request Texas811 locates at least two business days ahead.",
      sources: [sources.weatherfordEdcm, sources.weatherfordUtilityEmergencies, sources.weatherfordElectric, sources.texasHighVoltage],
    },
    {
      title: "Backfill, cover and curb cuts",
      text: "Excavated soil may go back into water line trenches only after hard rock, stones and roots larger than 2 inches are removed and the City Inspector approves it; otherwise granular backfill is used. Water lines need 42 inches of cover. A permit is required before any street ROW cut, including curb cuts and drive approaches, and for temporary construction access to a public street.",
      sources: [sources.weatherfordEdcm, sources.weatherfordDriveApproach],
    },
  ],
  faqs: [
    { question: "What are ROW work hours in Weatherford?", answer: "7 a.m. to 7 p.m. Monday through Friday. Saturday and other off-hours work needs advance approval from the Director, and only emergency work is allowed on Sundays and holidays." },
    { question: "Can I directionally bore along a Weatherford water main?", answer: "Not along City water or sewer mains 12 inches or larger, unless the Director of Utilities waives the rule in writing. Those installations use open excavation." },
    { question: "Do I need a permit to grade a lot in Weatherford?", answer: "Yes. The City's Engineering Design and Construction Manual says no one may fill, grade, excavate or disturb the surface of real property without a Grading or Site Development Permit." },
    { question: "How fast must a Weatherford street cut be covered?", answer: "In high traffic areas, within 24 hours, at least with asphalt. Temporary repairs are acceptable within 48 hours, and permanent repairs are due within 14 days." },
  ],
  nearbyCities: ["benbrook", "fort-worth", "dallas"],
  heroImage: {
    src: "/images/locations/weatherford-tx-construction-equipment-rental.webp",
    alt: "Excavator digging an open-cut water line trench with a trench box near overhead lines in Weatherford, Texas",
  },
  guides: [utilityLocatesGuideLink, trenchSafetyGuideLink, excavatorSizeGuide],
};

export const prosper: CityEntry = {
  name: "Prosper",
  slug: "prosper",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Prosper is a Collin and Denton County town near State Highway 289, about ten miles northwest of McKinney.",
  metaDescription:
    "Construction equipment rentals in Prosper, TX: mini excavators, compactors and skid steers for utility and new-street work, plus Town locates and ROW rules.",
  localIntro: [
    "Prosper is near State Highway 289, about ten miles northwest of McKinney in west central Collin County, and reaches into Denton County. The Handbook of Texas describes a railroad farm-market town founded in 1902, and the Census counted 9,423 residents in 2010 and 30,174 in 2020.",
    "Most equipment work follows that growth: water, sewer and paving for new development, and franchise utilities threading fiber, gas and power through new streets and easements. The Town runs its own right-of-way program, and its conditions are unusually specific about how machines sit on the ground.",
  ],
  useCaseContext: [
    "The Town of Prosper is not part of the 811 locate program for its own lines. Contractors register as ROW contractors, get an approved ROW permit and request Town water, sewer, utility and traffic locates using the permit's ROW number; no locates are provided without an approved permit.",
    "Its ROW pre-construction policy reads like a site checklist: plywood under bore rigs and mini excavators at all times, no rut marks, tarps over backfill and spoil piles, orange fencing around unattended holes, and potholing of gas services and of water lines 16 inches and larger before boring.",
    "Developer-built public infrastructure follows separate General Construction Notes, with longer weekday hours, Saturday work by notice and lime-stabilized street subgrade in the Austin Group formation.",
  ],
  featuredEquipment: [
    { slug: "mini-excavator-rental", reason: "Potholing gas crossings and 16-inch-plus water lines before boring, set on plywood." },
    { slug: "compactor-rental", reason: "Mechanical compaction of ROW excavations to match the surrounding undisturbed ground." },
    { slug: "skid-steer-rental", reason: "Daily backfill and cleanup of mud and debris from streets, sidewalks and lots." },
    { slug: "excavator-rental", reason: "Water and sewer mains for new development, which must be finished before franchise work starts." },
    { slug: "concrete-equipment-rental", reason: "Joint-to-joint replacement when a bore or cut breaks concrete pavement." },
    { slug: "wheel-loader-rental", reason: "Moving subgrade and fill material on new street and fire lane builds." },
  ],
  siteConsiderations: [
    {
      title: "Register, permit, then Town locates",
      text: "Before construction in Town ROW or easements, the contractor and every subcontractor register as ROW contractors with a certificate of insurance naming the Town, obtain an approved ROW permit and complete all Town water, sewer, utility and traffic locates. Email the Town's locate request form; water and sewer locates need 48 hours, and only contractors listed on the permit can request them. Allow five business days for permit review, and call the assigned inspector 24 hours ahead for an on-site preconstruction meeting.",
      sources: [sources.prosperRow, sources.prosperRowPrecon],
    },
    {
      title: "How machines sit on the site",
      text: "The pre-construction policy requires plywood under bore rigs and mini excavators at all times and prohibits rut marks. Backfill and spoil piles are tarped, unattended holes get orange fencing, and holes are backfilled within 48 hours, with no open holes or trenches left on or near sidewalks at the end of the day. Each truck carries a hard copy of the permit, parks in the direction of travel and shows door signs.",
      sources: [sources.prosperRowPrecon],
    },
    {
      title: "ROW work hours",
      text: "No Saturday or Sunday work is allowed under a ROW permit, and none on Town holidays. All boring and digging must stop at 3 p.m. Monday through Friday; only cleanup may continue after that. Streets may not be closed without permission and an approved traffic control plan, and the Police Department enforces the noise ordinance outside working hours.",
      sources: [sources.prosperRowPrecon],
    },
    {
      title: "Boring depth, potholing and separation",
      text: "Pothole all gas crossings before boring and all water lines 16 inches and larger, which should be visible to the inspector. Bores under streets and fire lanes are at least 36 inches deep, and shallow bores are filled with flowable cement and abandoned. New utilities stay at least 4 feet horizontally from water and sewer lines with 18 inches of vertical separation at crossings, and no digging is allowed within 1 foot behind curbs or pavement edges. Missiles may not be used for tunneling in any Town ROW, easement or HOA green space.",
      sources: [sources.prosperRowPrecon],
    },
    {
      title: "Restoration and neighbors",
      text: "Excavations in Town ROW need mechanical compaction equal to the adjacent undisturbed material; uneven final grade that ponds water or leaves ruts can get a contractor removed from the approved franchise list. Concrete broken because of a noncompliant bore is replaced joint to joint. Residents and builders get 48 hours' notice by signage and door hangers before site work, and the final inspection on each street includes running residents' sprinklers.",
      sources: [sources.prosperRowPrecon],
    },
    {
      title: "Developer construction hours and closures",
      text: "For public infrastructure under approved civil plans, the Town's General Construction Notes set normal hours of 7 a.m. to 7 p.m. Monday through Friday, with Saturday work from 8 a.m. to 5 p.m. when the construction inspector gets written notice before noon on the preceding Thursday. Road closures are requested 72 hours ahead; one that removes a building's second access point is limited to 48 hours and needs Fire Marshal approval. Earthwork and lime application on street subgrade start only with the inspector's authorization.",
      sources: [sources.prosperGeneralNotes, sources.tshaProsper, sources.censusProsper],
    },
  ],
  faqs: [
    { question: "Does Prosper use Texas811 for Town water and sewer locates?", answer: "No. The Town is not part of the 811 program for its lines. Email the Town's locate request form with your approved ROW permit number, at least 48 hours before work." },
    { question: "What hours can I work in Prosper's right-of-way?", answer: "Weekdays only, with no Saturday, Sunday or Town holiday work under a ROW permit. All boring and digging stops at 3 p.m.; only cleanup is allowed after that." },
    { question: "How deep must bores be in Prosper?", answer: "At least 36 inches under streets and fire lanes. Pothole gas crossings and water lines 16 inches and larger before boring, and don't use missiles for tunneling." },
    { question: "Can developer crews work Saturdays in Prosper?", answer: "Under the General Construction Notes, Saturday work from 8 a.m. to 5 p.m. is allowed with written notice to the construction inspector before noon the preceding Thursday. ROW permit work has no weekend hours." },
  ],
  nearbyCities: ["frisco", "mckinney", "little-elm", "anna", "melissa", "dallas"],
  heroImage: {
    src: "/images/locations/prosper-tx-construction-equipment-rental.webp",
    alt: "Mini excavator on plywood potholing beside a tarped spoil pile in a new Prosper, Texas subdivision",
  },
  guides: [utilityLocatesGuideLink, compactionGuideLink, trencherGuideLink],
};

// Friday QA 2026-11-20: San Antonio, Austin and Houston rebuilt from the shared
// launch template onto the rich local-research layout. Each fact is from the linked page.
export const sanAntonio: CityEntry = {
  name: "San Antonio",
  slug: "san-antonio",
  region: "the San Antonio area",
  shortDescription: "San Antonio is one of the largest cities in Texas, in South-Central Texas.",
  metaDescription:
    "Construction equipment rentals in San Antonio, TX: excavators, trenchers and skid steers, plus City ROW registration, excavation and lane closure permits, SAWS and aquifer rules.",
  localIntro: [
    "In San Antonio, digging or closing a lane in a City street runs through Public Works' Right-of-Way Management Division. A contractor's company has to be registered, insured and bonded in the City's RoWM system before it can submit its first permit.",
    "Parts of Bexar County sit over the Edwards Aquifer Recharge Zone, where SAWS reviews development and building permits under the City's Aquifer Protection Ordinance. Both reviews affect when a machine can start digging.",
  ],
  useCaseContext: [
    "Utility work is sorted by length. Excavation or boring of 49 feet or less is a simple permit with a site plan, while 50 feet or more becomes a project permit that has to be filed at least 30 days before work starts, with a Project Information Form, a KMZ file and a traffic control plan. A trencher or mini excavator booked for a long service run should line up with that 30-day window.",
    "Water and sewer tie-ins add a second agency. Any company connecting to San Antonio Water System infrastructure uploads the General Contractors Permit issued by SAWS before the City ROW permit can be paid for.",
    "Site clearing starts with trees. The Development Services Department requires a tree application before any development, and projects that remove trees or disturb vegetation file a Tree Preservation Plan with it, so clearing equipment is best scheduled after that review.",
  ],
  featuredEquipment: [
    { slug: "trencher-rental", reason: "Utility runs that cross the 50-foot line into a City project permit and its 30-day lead time." },
    { slug: "mini-excavator-rental", reason: "Short point repairs and SAWS tie-ins under a simple excavation permit." },
    { slug: "skid-steer-rental", reason: "Clearing and grading once the tree application or Tree Preservation Plan is approved." },
    { slug: "excavator-rental", reason: "Mass excavation on larger subdivision and commercial sites, including those over the Recharge Zone." },
    { slug: "compactor-rental", reason: "Backfill in City streets, inspected under the Utility Excavation Criteria Manual." },
    { slug: "concrete-equipment-rental", reason: "Sidewalk, curb, driveway approach and turn lane work under a Lane/Sidewalk Closure Permit." },
  ],
  siteConsiderations: [
    {
      title: "Register before the first ROW permit",
      text: "Before submitting any permit request, a company registers in the City's Right of Way Management (RoWM) system, pays the $50 registration fee and meets the insurance and bond requirements: $5 million combined general liability and umbrella, $1 million auto liability, $1 million workers' compensation, and either a $100,000 bond covering unlimited permits or a $10,000 bond per permit address.",
      sources: [sources.saRowPermits],
    },
    {
      title: "Simple versus project excavation permits",
      text: "Utility excavation and street boring of 49 feet or less, and non-excavation permits, use the simple permit with site plans and a traffic control plan if traffic is affected. Runs of 50 feet or more, pipe bursting and CIPP manhole work use a project permit billed by a daily tier based on the expected number of days, filed at least 30 days ahead with plans, a Project Information Form and a KMZ file.",
      sources: [sources.saRowPermitTypes, sources.saRowPermits],
    },
    {
      title: "Lane and sidewalk closures",
      text: "A Lane/Sidewalk Closure Permit covers temporary full or partial closures, including removing, repairing or installing sidewalks, driveway approaches, curbs and gutters, medians, turn lanes and traffic signals. Its daily fee is calculated from the square footage of the closed area.",
      sources: [sources.saRowPermitTypes],
    },
    {
      title: "SAWS connections",
      text: "Companies performing tie-ins to SAWS water or sewer infrastructure must upload the General Contractors Permit issued by SAWS with the ROW permit, and provide it before paying for the permit.",
      sources: [sources.saRowPermits, sources.saRowPermitTypes],
    },
    {
      title: "Restoration violations",
      text: "ROW inspectors can assess violations at $750 per day per violation until the City's infrastructure is put back in line with its guidelines. Backfill is governed by City Code sec. 29-142 and the Utility Excavation Criteria Manual.",
      sources: [sources.saRowPermits],
    },
    {
      title: "Tree application before clearing",
      text: "A tree application must be submitted before any development of property. Development that removes trees and disturbs vegetation needs a Tree Preservation Plan; in some cases a tree permit or tree affidavit can be used instead. The City also enforces an Oak Wilt Control Ordinance.",
      sources: [sources.saTreePreservation],
    },
    {
      title: "Edwards Aquifer Recharge Zone",
      text: "Over the Recharge Zone in Bexar County, SAWS assigns Category 1, 2 or 3 designations, reviews Aquifer Protection Plans for Category 2 and 3 properties, and reviews building permits before release under the Aquifer Protection Ordinance (City Code ch. 34). Water Pollution Abatement Plans are filed with the Texas Commission on Environmental Quality, and SAWS comments on them.",
      sources: [sources.sawsAquiferProtection, sources.tceqEdwardsAquifer],
    },
    {
      title: "Locates before digging",
      text: "Public Works directs excavators to Texas811 and SAWS before digging or looking for utilities. Under Texas law, the one-call notice has to go in at least 48 hours ahead, not counting weekends and holidays.",
      sources: [sources.saRowPermits, sources.texas811, sources.utilitiesCode251],
    },
  ],
  faqs: [
    { question: "How far ahead do I file a San Antonio excavation permit?", answer: "Excavation of 50 linear feet or more needs a project permit submitted at least 30 days before work starts, with project plans and a Project Information Form. Shorter utility cuts and bores use the simple permit." },
    { question: "Do I need to register before pulling a San Antonio ROW permit?", answer: "Yes. Register the company in the City's RoWM system, pay the $50 registration fee and have the required insurance and bond on file before submitting a permit." },
    { question: "What does a SAWS tie-in need?", answer: "Upload the General Contractors Permit issued by SAWS with your City ROW permit; it is required before the permit can be paid for." },
    { question: "Is there a tree review before site clearing in San Antonio?", answer: "Yes. Submit a tree application before development; projects that remove trees or disturb vegetation also need a Tree Preservation Plan." },
  ],
  heroImage: {
    src: "/images/locations/san-antonio-tx-construction-equipment-rental.webp",
    alt: "Ride-on trencher cutting a utility trench through pale caliche on a new subdivision lot in San Antonio, Texas",
  },
  guides: [utilityLocatesGuideLink, trencherGuideLink, sitePrepGuide, trenchSafetyGuideLink],
};

export const austin: CityEntry = {
  name: "Austin",
  slug: "austin",
  region: "Central Texas",
  shortDescription: "Austin is the Texas state capital, in the heart of Central Texas.",
  metaDescription:
    "Construction equipment rentals in Austin, TX: excavators, cranes, lifts and loaders, plus City EX and TURP permits, ROW work hours and Protected and Heritage tree rules.",
  localIntro: [
    "Austin issues right-of-way permits through Transportation and Public Works and its Austin Build + Connect portal. Any soil disturbance in the ROW needs an Excavation (EX) permit, and above-ground work that closes or barricades the street, such as a crane set for a roof job, needs a Temporary Use of Right-of-Way (TURP) permit.",
    "Trees are the other early check. The City regulates trees on private property by trunk diameter, and Protected and Heritage trees can stop a clearing job until a permit or variance is in hand.",
  ],
  useCaseContext: [
    "Excavation fees run by the day from the first cut until an inspector approves final restoration, and each street cut needs its own EX permit. That makes quick restoration part of the rental plan: a compactor and a concrete crew ready when the trench is backfilled shorten the billing period.",
    "Crane and lift work counts as ROW use whenever the machine or its traffic control sits in the street, even if the job is entirely on private property. The TURP fee is based on the active work area, so the application lists the crane's footprint with outriggers extended.",
    "Material handling has its own clock. Within 600 feet of a residence, church, hospital, hotel or motel, ROW work may not run machines that load or unload sand, rock or gravel between 7 p.m. and 6 a.m.",
  ],
  featuredEquipment: [
    { slug: "mini-excavator-rental", reason: "Utility cuts permitted street by street under separate EX permits." },
    { slug: "compactor-rental", reason: "Backfill and base work that ends daily ROW usage fees once restoration is approved." },
    { slug: "boom-lift-rental", reason: "Building repairs where the lift or its traffic control occupies the ROW under a TURP." },
    { slug: "telehandler-rental", reason: "Upper-floor material lifts planned so the machine stays off the street or under a TURP." },
    { slug: "wheel-loader-rental", reason: "Aggregate handling that has to stop overnight near homes and other sensitive uses." },
    { slug: "skid-steer-rental", reason: "Clearing work planned around Protected and Heritage tree root zones." },
  ],
  siteConsiderations: [
    {
      title: "Excavation (EX) permits",
      text: "Any excavation in the ROW needs an EX permit, and a separate permit is required for each street cut. Daily ROW usage fees apply from the first cut until an inspector approves final restoration. Protected streets need a Restoration/Paving Plan, and utility crossings may need a bore profile sealed by a Texas Professional Engineer.",
      sources: [sources.austinRowPermits],
    },
    {
      title: "Temporary Use of Right-of-Way (TURP)",
      text: "A TURP covers above-ground construction that closes or barricades part of the ROW, and is also required when the work is on private property but the traffic control is placed in the City's ROW. Fees are based on the length and width of the active work area, not the cones and advance signs.",
      sources: [sources.austinRowPermits],
    },
    {
      title: "Bond, insurance and contractor license",
      text: "Dumpster, TURP, sidewalk café, driveway/sidewalk and excavation permits all require insurance and a $10,000 bond. Excavation and driveway/sidewalk work also require a ROW Contractor License, issued after the City reviews the bond, insurance, a resolution of authority and an authorized agent form. Subcontractors who affect the ROW must be named on the permit.",
      sources: [sources.austinRowContractors, sources.austinRowPermits],
    },
    {
      title: "Downtown and large-area coordination",
      text: "Excavations affecting 25 feet or more inside the Downtown Austin Project Coordination Zone need DAPCZ and Austin Utility Location and Coordination Committee approval, and those affecting 300 feet or more anywhere in the City need AULCC approval.",
      sources: [sources.austinRowPermits],
    },
    {
      title: "Traffic control",
      text: "Traffic control must follow the Texas MUTCD and Austin's Transportation Criteria Manual, be set by trained personnel or a barricade company, and be removed after approved work hours. When a signalized intersection is inside the traffic control area, the contractor contacts the Mobility Management Center two weeks before installing devices.",
      sources: [sources.austinRowPermits],
    },
    {
      title: "ROW work hours and noise",
      text: "ROW work may not make noise audible to an adjacent business or residence between 10:30 p.m. and 7 a.m., and may not run machines that separate, load or unload sand, rock or gravel within 600 feet of a residence, church, hospital, hotel or motel between 7 p.m. and 6 a.m., except concrete work under a separate non-peak concrete pour permit (City Code sec. 9-2-21).",
      sources: [sources.austinRowPermits],
    },
    {
      title: "Protected and Heritage trees",
      text: "Trees 19 inches or more in diameter, measured 4.5 feet above the ground, are Protected and need a permit to remove or impact. Trees of listed species such as oaks, pecans, cedar elms and bald cypress at 24 inches or more are Heritage trees and need a variance, and variances for Heritage trees 30 inches and larger go through a public process. The ordinance applies in the City's full and limited purpose jurisdictions, not the ETJ.",
      sources: [sources.austinCityArborist],
    },
    {
      title: "Locates",
      text: "Before excavation in the ROW, underground utilities must be located and marked using the APWA uniform color codes. Texas law requires the one-call notice at least 48 hours before digging, excluding weekends and holidays.",
      sources: [sources.austinRowPermits, sources.texas811, sources.utilitiesCode251],
    },
  ],
  faqs: [
    { question: "Do I need a permit to park a crane in an Austin street?", answer: "Yes. Above-ground work that closes or barricades the ROW needs a TURP, with the crane's dimensions with outriggers extended listed as the active work area." },
    { question: "How many excavation permits does an Austin utility job need?", answer: "One per street cut. Several blocks of the same street can share a permit, but separate streets or an alley each need their own." },
    { question: "Can I load gravel at night on an Austin ROW job?", answer: "Not within 600 feet of a residence, church, hospital, hotel or motel between 7 p.m. and 6 a.m. Concrete placement may run under a separate non-peak concrete pour permit." },
    { question: "Which trees stop clearing work in Austin?", answer: "Trees 19 inches or more in diameter need a permit to remove or impact, and Heritage species at 24 inches or more need a variance." },
  ],
  heroImage: {
    src: "/images/locations/austin-tx-construction-equipment-rental.webp",
    alt: "Mini excavator at a street cut beside a fenced live oak on a residential street of older bungalows in Austin, Texas",
  },
  guides: [utilityLocatesGuideLink, boomLiftGuide, compactionGuideLink, sitePrepGuide],
};

export const houston: CityEntry = {
  name: "Houston",
  slug: "houston",
  region: "the Greater Houston area",
  shortDescription: "Houston is the largest city in Texas, near the Gulf Coast.",
  metaDescription:
    "Construction equipment rentals in Houston, TX: excavators, loaders and compactors, plus Street Cut and mobility permits, floodplain fill rules and construction noise hours.",
  localIntro: [
    "Houston Public Works handles street cuts through its online Street Cut Permit System, and lane or sidewalk closures through a separate mobility permit. Before filing a cut, the contractor has to know the pavement age, whether the street is in the Central Business District and whether it is on the Major Thoroughfare Plan.",
    "Flooding shapes the rest. Construction in the 100-year or 500-year floodplain or the floodway needs a floodplain development permit, and grading there is reviewed as excavation and fill.",
  ],
  useCaseContext: [
    "A Scheduled Excavation Permit is valid for up to 14 days, and a 48 Hour Notice to Commence Work goes in two business days before the first cut. Restoration is reported with a Certificate of Restoration; missing it suspends the contractor's ability to file new applications, so the compactor and paving crew are part of closing the job.",
    "Steel plating is permitted separately. If a trench will be covered with steel plate as a temporary surface, the street cut application routes to a Steel Plate Permit for the number of days the plate stays down.",
    "On floodplain sites, inspections before construction, before fill and at final may ask for evidence that spoils were removed and placed outside the floodplain, which affects how many trucks and loaders a site needs.",
  ],
  featuredEquipment: [
    { slug: "mini-excavator-rental", reason: "Street cuts under a 14-day Scheduled Excavation Permit." },
    { slug: "compactor-rental", reason: "Backfill that must pass inspection before a Certificate of Restoration." },
    { slug: "excavator-rental", reason: "Detention and mitigation excavation on floodplain sites." },
    { slug: "wheel-loader-rental", reason: "Loading spoils that have to leave the floodplain." },
    { slug: "skid-steer-rental", reason: "Fine grading to an approved grading and drainage plan." },
    { slug: "boom-lift-rental", reason: "Facade and building work where closures near the Galleria, Medical Center or light rail need extra coordination." },
  ],
  siteConsiderations: [
    {
      title: "Street cut permits",
      text: "Any excavation that cuts, penetrates or bores under paved public way, including sidewalks and drainage, needs a Scheduled Excavation Permit through the Street Cut Permit System. Applicants register, show proof of liability insurance, submit the 48 Hour Notice to Commence Work two business days before excavating, and file a Certificate of Restoration when done. The permit is posted at the site on a sign at least 36 by 36 inches, and a Lane Closure Permit must be in place before excavation begins.",
      sources: [sources.houstonStreetCut, sources.houstonScpsHelp],
    },
    {
      title: "Before filing a street cut",
      text: "The pavement age of the street, whether it lies in the Central Business District or on the Major Thoroughfare Plan, and the address and nearest cross street all have to be determined before filing; the SCPS map shows each. Steel plate used as a temporary surface needs its own Steel Plate Permit.",
      sources: [sources.houstonScpsHelp, sources.houstonStreetCut],
    },
    {
      title: "Mobility permits for lane and sidewalk closures",
      text: "Obstructing a public roadway or sidewalk is unlawful without a permit. The mobility permit is priced per lane or sidewalk, per block, per week, with higher rates on major thoroughfares and collectors and during peak hours, and processing can take up to 10 business days.",
      sources: [sources.houstonObstructions],
    },
    {
      title: "Traffic control plans",
      text: "Under the City's obstruction rules, closing more than one lane may require a traffic control plan signed by a registered professional engineer, while single-lane closures follow the Texas MUTCD without a signed plan. Full sidewalk closures may need a sealed pedestrian plan; partial closures don't if a 5-foot walkway stays open.",
      sources: [sources.houstonObstructionRules],
    },
    {
      title: "Extra coordination areas",
      text: "Closures in the Central Business District, the Galleria, METRO light rail and transit corridors, the Texas Medical Center and Greenway Plaza require coordination with other agencies before approval, which can add review time.",
      sources: [sources.houstonObstructionRules],
    },
    {
      title: "Floodplain development and fill",
      text: "The Floodplain Management Office issues floodplain development permits for any construction activity in the 500-year floodplain, 100-year floodplain and floodway. Fill and grade permits need a mitigation plan, a topographic survey, a grading and drainage plan and, in a conveyance zone, a conveyance analysis; the approved plans and permit stay on site in public view.",
      sources: [sources.houstonFloodplainOffice, sources.houstonFillGrade],
    },
    {
      title: "Construction noise",
      text: "Chapter 30 gives construction, excavation and demolition an affirmative defense only between 7 a.m. and 8 p.m., and only when the sound does not exceed 85 dB(A) at the property line of the residential property receiving it.",
      sources: [sources.houstonNoiseCode],
    },
    {
      title: "Locates",
      text: "Texas law requires excavators to give one-call notice at least 48 hours before digging, excluding weekends and holidays. Utilities in existing vaults or conduits reached through a manhole are outside the street cut permit.",
      sources: [sources.texas811, sources.utilitiesCode251, sources.houstonStreetCut],
    },
  ],
  faqs: [
    { question: "How long is a Houston street cut permit good for?", answer: "A Scheduled Excavation Permit is valid for up to 14 days. Submit the 48 Hour Notice to Commence Work two business days before excavating, and get a Lane Closure Permit before work starts." },
    { question: "What happens if I don't file a Certificate of Restoration in Houston?", answer: "It is a Street Cut Ordinance violation, and your ability to submit new applications is suspended until it is corrected." },
    { question: "Do I need a floodplain permit to grade a Houston site?", answer: "Any construction in the 100-year or 500-year floodplain or the floodway needs a floodplain development permit, and fill and grade permits require a mitigation plan and topographic survey." },
    { question: "What hours can construction run in Houston?", answer: "Chapter 30's construction defense covers work between 7 a.m. and 8 p.m. that stays at or below 85 dB(A) at the receiving residential property line." },
  ],
  heroImage: {
    src: "/images/locations/houston-tx-construction-equipment-rental.webp",
    alt: "Excavator loading a dump truck beside a wheel loader at a detention pond dig on flat open ground in Houston, Texas",
  },
  guides: [utilityLocatesGuideLink, excavatorSizeGuide, compactionGuideLink, trenchSafetyGuideLink],
};

const boringGuideLink: CityGuideLink = {
  slug: "boring-vs-open-cut",
  reason: "When cities require a bore under a street or driveway, and what each method needs on site.",
};

const laneClosureGuideLink: CityGuideLink = {
  slug: "lane-closures-and-traffic-control",
  reason: "Traffic control plans, tapers, closure windows and flaggers for equipment work in the street.",
};

export const greenville: CityEntry = {
  name: "Greenville",
  slug: "greenville",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Greenville is the Hunt County seat on Interstate 30, about sixty miles northeast of Dallas.",
  metaDescription:
    "Construction equipment rentals in Greenville, TX: mini excavators, trenchers and saws for utility and street work under the City's 2026 ROW policy and bore rules.",
  localIntro: [
    "Greenville is the Hunt County seat, sixty miles northeast of Dallas on Interstate 30 at the eastern edge of the Dallas–Fort Worth area. The Handbook of Texas traces it from a blackland cotton and railroad town to an industrial center built around Majors Field, the World War II airfield that later housed aircraft overhaul and defense electronics work. The 2020 Census counted 28,164 residents.",
    "The City has run its own utilities for a long time: in 1891 it bought an electric plant, the first municipally owned system of its kind in Texas. Crews still draw construction water from hydrants through City meters issued by GEUS, and most rental questions here come back to the right-of-way policy the City adopted in August 2026.",
  ],
  useCaseContext: [
    "Greenville's ROW Construction Policy covers every kind of work in public right-of-way: installing, repairing or relocating facilities, changing the surface or subsurface, and cutting or restoring pavement. Each permit also calls for a third-party inspector who certifies that the right-of-way wasn't damaged.",
    "The policy is written around boring. Concrete streets and driveways are bored rather than cut, every City water, sewer and storm line a bore crosses gets a test hole first, and the bore is tracked and marked as it advances. That puts mini excavators on bore pits and test holes, with trenchers and rammers on the open runs in yards and easements.",
    "Right-of-way work runs on a short weekday schedule, 7 a.m. to 4 p.m., and stops early on Fridays near City mains. Lane closures on highways, arterials and collectors are held to two hours per daylight period without advance approval, so time deliveries and setup around that limit.",
  ],
  featuredEquipment: [
    { slug: "mini-excavator-rental", reason: "Bore pits set at least 5 feet back from the roadway, and test holes at each City line a bore crosses." },
    { slug: "trencher-rental", reason: "Open-cut service and conduit runs in yards and easements, away from concrete that must be bored." },
    { slug: "compactor-rental", reason: "Backfilling bore pits and test holes right after the work in them is finished." },
    { slug: "concrete-equipment-rental", reason: "Saw cuts and pavement restoration where Public Works approves a cut or repair." },
    { slug: "skid-steer-rental", reason: "Moving spoil and materials so nothing sits in a traffic lane during a closure." },
    { slug: "excavator-rental", reason: "Larger water, sewer and storm installs for new development under approved plans." },
  ],
  siteConsiderations: [
    {
      title: "ROW permit and third-party inspection",
      text: "A ROW construction permit from Community Development is required to install, excavate, repair or relocate facilities, change the surface or subsurface, or cut or repair pavement in public right-of-way. The contractor engages a third-party inspector, who submits a signed report certifying that no damage was caused; Public Works may waive that for a residential home that isn't part of a multi-property development. Work by City crews, and some repairs with no cutting, boring, excavation or traffic obstruction, typically don't need a permit.",
      sources: [sources.greenvilleRowPolicy],
    },
    {
      title: "Locate requests and white lining",
      text: "Request the permit at least a week before construction so locates can be completed. Locate and record-drawing requests should name the street, the side of the street and limits no more than 50 feet beyond the planned work. White-line the excavation path, bore pits, trench limits, drilling routes and work boundaries, and keep the marks visible until locating is done; requests without proper white lining can be delayed, denied or marked from the ticket alone.",
      sources: [sources.greenvilleRowPolicy, sources.texas811],
    },
    {
      title: "Boring under concrete",
      text: "Concrete driveways and streets are bored, not open cut, and the bore must span the street's full ultimate width under the Future Thoroughfare Development Plan. Missiles and jetting aren't allowed. Dig a test hole at every City water, sanitary sewer and storm main and lateral the bore will cross and keep at least 36 inches of separation; a bore running within 10 feet of a parallel City line needs that line physically located at intervals Public Works accepts. Voids are pressure grouted for the full length, and the locator marks each stem with a white dot and the depth at every other stem.",
      sources: [sources.greenvilleRowPolicy],
    },
    {
      title: "Bore pits and damaged lines",
      text: "Bore pits stay at least 5 feet from the roadway so curb, gutter and shoulder aren't undermined, and pits and test holes are backfilled and compacted immediately after use. Public Works can require a camera run of sewer or storm lines within 3 feet of a bore, with the recording due within 24 hours. If a City line is hit, report it to TX811 first, then to the owner and the Engineering Construction Inspector; only City Public Works repairs City mains and service laterals.",
      sources: [sources.greenvilleRowPolicy],
    },
    {
      title: "Work hours and holidays",
      text: "Permitted ROW work runs 7 a.m. to 4 p.m. Monday through Friday unless Public Works authorizes another schedule in writing. Boring and excavation within 10 feet of a City main or lateral stop by noon Friday, and all work stops by noon on the last business day before a City holiday. Public Works can also require night work for safety or to limit traffic disruption.",
      sources: [sources.greenvilleRowPolicy, sources.tshaGreenville, sources.censusGreenville],
    },
    {
      title: "Lane closures and barricades",
      text: "On highways, arterials and collectors, a lane closure is limited to two hours in a single daylight period unless approved in advance, and streets at or next to schools can't have traffic interference from 6 to 9 a.m. or 3 to 6 p.m. on school days. Under the City Code, a closure permit application goes in at least five days ahead with a barricading layout and a traffic control plan sealed by a professional engineer, and the City can require equipment, materials and dirt to stay out of traffic lanes and excavations to be covered or filled during peak periods or at night.",
      sources: [sources.greenvilleRowPolicy, sources.greenvilleStreetClosings],
    },
  ],
  faqs: [
    { question: "What are right-of-way work hours in Greenville?", answer: "7 a.m. to 4 p.m., Monday through Friday, unless Public Works approves another schedule in writing. Boring and digging within 10 feet of a City main or lateral stop at noon Friday, and all work stops at noon before a City holiday." },
    { question: "Can I open cut a driveway or street in Greenville?", answer: "Not a concrete one. The ROW policy requires concrete driveways and streets to be bored, without missiles or jetting, and the bore has to cover the street's full planned width." },
    { question: "Do I need test holes before boring in Greenville?", answer: "Yes. Dig one at every City water, sewer and storm main and lateral the bore crosses to confirm location and depth, and keep at least 36 inches of separation from those lines." },
    { question: "How far ahead should I apply for a Greenville ROW permit?", answer: "At least a week before construction so locates can be finished. Keep the requested limits tight and white-line the route, pits and work area before the locators arrive." },
  ],
  nearbyCities: ["rockwall", "rowlett", "wylie", "garland", "royse-city", "dallas"],
  heroImage: {
    src: "/images/locations/greenville-tx-construction-equipment-rental.webp",
    alt: "Tracked trencher and mini excavator on a white-lined utility route in a grassy easement in Greenville, Texas",
  },
  guides: [boringGuideLink, utilityLocatesGuideLink, laneClosureGuideLink],
};

export const sachse: CityEntry = {
  name: "Sachse",
  slug: "sachse",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Sachse is on State Highway 78 northeast of Garland, spanning far northeastern Dallas County and southern Collin County.",
  metaDescription:
    "Construction equipment rentals in Sachse, TX: excavators, loaders and rollers for clay subgrade and street work, plus the City's closure windows and locate rules.",
  localIntro: [
    "Sachse is on State Highway 78, three miles northeast of Garland and seventeen miles northeast of Dallas, and it straddles the line between Dallas and Collin counties. The Handbook of Texas describes a railroad stop dating to 1886 that had become a residential suburb of Garland by the 1980s; the town counted 9,751 residents in 2000 and the 2020 Census counted 27,103.",
    "That growth means streets, utilities and subdivisions built on expansive North Texas clay. Sachse's Engineering Design Manual and standard construction notes spell out how deep that clay gets treated before paving and when crews may close a lane.",
  ],
  useCaseContext: [
    "For arterial streets, the design manual calls for a geotechnical report and sets moisture conditioning depth by measured swell, from 60 inches at moderate swell to 96 inches at the high end. Soils with high sulfate content get lime in two applications, and a moisture barrier goes behind the curb wherever soils are conditioned.",
    "That is excavator, loader and roller work long before concrete arrives. Fill and lime-treated subgrade go down in lifts no thicker than 8 inches, and subgrade work can't begin until the City has verified utility trench backfill testing and authorized it.",
    "In existing streets, the work is mostly franchise utilities, service repairs and driveway approaches under a ROW permit, with lane closures held to late morning and early afternoon.",
  ],
  featuredEquipment: [
    { slug: "excavator-rental", reason: "Utility trenches and deep moisture-conditioning cuts on arterial and subdivision streets." },
    { slug: "wheel-loader-rental", reason: "Moving and mixing clay during moisture conditioning and lime treatment." },
    { slug: "compactor-rental", reason: "Fill and lime subgrade in 8-inch lifts to 95 percent of standard Proctor." },
    { slug: "mini-excavator-rental", reason: "Service repairs and pits in the right-of-way that fit inside a single closure window." },
    { slug: "concrete-equipment-rental", reason: "Streets, alleys, sidewalks and approaches poured to the City's 4,000 psi mix." },
    { slug: "skid-steer-rental", reason: "Cleanup that keeps neighboring streets and driveways free of mud and debris." },
  ],
  siteConsiderations: [
    {
      title: "Subgrade design on arterials",
      text: "Arterial streets need a geotechnical investigation and pavement design, with borings at no more than 500-foot spacing to at least 20 feet below finished subgrade. Moisture conditioning depth follows measured average swell: none below 2 percent, 60 inches from 2 to 6 percent, 72 inches from 6 to 8 percent, 84 inches from 8 to 10 percent and 96 inches at 10 percent or more, with potential vertical rise held to 4.5 inches. If more than two months pass between moisture conditioning and liming, the subgrade is re-evaluated.",
      sources: [sources.sachseDesignManual],
    },
    {
      title: "Lime, sulfates and compaction",
      text: "Where soils are moisture conditioned, a moisture barrier extends 3 feet behind the back of curb, and formations above 6,000 ppm sulfates get lime in a double application. Fill and lime subgrade are placed in compacted lifts of 8 inches or less at 95 percent of standard Proctor density and 0 to 6 percent above optimum moisture. No earthwork, lime or subgrade preparation for streets, alleys, sidewalks, trails or fire lanes starts without City authorization, which follows verified utility trench backfill testing.",
      sources: [sources.sachseDesignManual, sources.sachseConstructionDetails],
    },
    {
      title: "ROW permits and City locates",
      text: "ROW permit applications are submitted to the City electronically with two plan sets, including traffic control, erosion control and construction details, and work along SH 78 or the President George Bush Turnpike also needs the TxDOT or NTTA permit. Call the Public Works coordinator at least 48 hours ahead for City line locates and use Texas811 for other utilities. Traffic and water locates are done in increments, and no work is allowed until all locates are marked.",
      sources: [sources.sachseRowPacket, sources.texas811],
    },
    {
      title: "Lane closure windows",
      text: "Requests to close a street, alley or fire lane go through the City construction inspector at least 48 hours ahead, and closures aren't allowed before 9 a.m. or after 3:30 p.m. on weekdays without City approval, or during school zone times. A site-specific traffic control plan sealed by a Texas professional engineer is due at least 10 business days before work on a City street. Overnight lane closures need City approval, and an arterial lane or shoulder closure that runs into the night needs arrow boards.",
      sources: [sources.sachseConstructionDetails],
    },
    {
      title: "Trench safety and staging",
      text: "Under the City's general construction notes, the contractor submits a trench safety plan sealed by a Texas professional engineer before excavation, names the OSHA competent person, and keeps a copy on the job. Materials can't be stockpiled or staged in the right-of-way without authorization, adjacent streets and driveways stay clear of mud and debris, and the notes call for a construction site notice on disturbance over 1 acre and a notice of intent at 5 acres or more.",
      sources: [sources.sachseConstructionDetails, sources.oshaTrenching, sources.tceqConstructionStormwater],
    },
    {
      title: "Concrete and noise hours",
      text: "Concrete paving in City right-of-way needs a 28-day strength of 4,000 psi, isn't placed when the air temperature is below 40°F and falling, and stays closed to traffic for seven days or until it reaches 3,000 psi. Under the City's noise chapter, construction sound is a defense only between 7 a.m. and 9 p.m.",
      sources: [sources.sachseConstructionDetails, sources.sachseNoise, sources.tshaSachse, sources.censusSachse],
    },
  ],
  faqs: [
    { question: "When can lanes be closed in Sachse?", answer: "Weekdays from 9 a.m. to 3:30 p.m. unless the City approves otherwise, and not during school zone times. Request the closure through the construction inspector at least 48 hours ahead." },
    { question: "How deep is subgrade moisture conditioning in Sachse?", answer: "It depends on measured swell. For arterials, the design manual calls for none below 2 percent average swell and 60 to 96 inches above that, with a moisture barrier 3 feet behind the curb." },
    { question: "Who locates City water and sewer lines in Sachse?", answer: "The City's Public Works coordinator, with at least 48 hours' notice. Use Texas811 for other utilities; no work is allowed until all locates are marked." },
    { question: "Do I need a trench safety plan in Sachse?", answer: "On work under the City's construction notes, yes. A plan sealed by a Texas professional engineer, naming the competent person, goes to the City before excavation and stays on site." },
  ],
  nearbyCities: ["garland", "wylie", "rowlett", "richardson", "plano", "murphy", "dallas"],
  heroImage: {
    src: "/images/locations/sachse-tx-construction-equipment-rental.webp",
    alt: "Wheel loader spreading lime-treated clay beside a smooth-drum roller on a new street subgrade in Sachse, Texas",
  },
  guides: [compactionGuideLink, laneClosureGuideLink, trenchSafetyGuideLink],
};

export const colleyville: CityEntry = {
  name: "Colleyville",
  slug: "colleyville",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Colleyville is a northeast Tarrant County city on State Highway 26, bordered by Southlake, Grapevine, Euless, Bedford and Hurst.",
  metaDescription:
    "Construction equipment rentals in Colleyville, TX: mini excavators, loaders and trenchers for rebuilds on wooded lots, with tree root zone and City locate rules.",
  localIntro: [
    "Colleyville is a northeast Tarrant County suburb on State Highway 26, bordered by Southlake, Grapevine, Euless, Bedford and Hurst. The Handbook of Texas notes that in the 1980s the town divided over growth, between residents who wanted only expensive single-family homes on large lots and those who favored smaller lots. The 2020 Census counted 26,057 residents.",
    "Much of today's equipment work happens on established residential lots with mature trees: demolitions, new houses, additions, pools and service lines. Colleyville's rules concentrate on protecting trees and drainage before machines arrive, and the City handles its own water and sewer locates outside Texas811.",
  ],
  useCaseContext: [
    "Urban Forestry review applies to tree removal, new buildings, additions, demolition and any site work that grades, fills, excavates or clears. Protected trees are mapped with a critical root zone sized to the trunk, and protection fencing has to be in place and inspected before grading, tree removal or building permits are issued.",
    "That shapes the rental list: compact loaders and mini excavators that can work outside fenced root zones, trenchers routed around them, and bores under a root zone where a line has to cross it. On teardown lots, no equipment can even be staged until the demolition permit is issued.",
    "Construction is allowed from 7 a.m. to 6 p.m. Monday through Saturday, holidays included. Sunday construction needs a variance from City Council.",
  ],
  featuredEquipment: [
    { slug: "mini-excavator-rental", reason: "Footings, pool digs and service connections outside fenced critical root zones." },
    { slug: "skid-steer-rental", reason: "Lot grading to the engineered drainage plan and spreading topsoil for final vegetation." },
    { slug: "trencher-rental", reason: "Irrigation and service runs laid out so they don't cross a protected tree's root zone." },
    { slug: "excavator-rental", reason: "House demolition and haul-off on teardown lots once the permit is issued." },
    { slug: "compactor-rental", reason: "Backfill around new foundations and utility trenches before the lot grading inspection." },
    { slug: "concrete-equipment-rental", reason: "Driveways and flatwork on new homes, poured after the grading plan is approved." },
  ],
  siteConsiderations: [
    {
      title: "Urban Forestry review",
      text: "Review is required for tree removal, new buildings and additions, demolition, and grading, filling, excavating or clearing. Submit a tree survey and plan with the permit. Protected trees are at least 6 inches in diameter and 15 feet tall, with listed species excluded, and removals need a separate Tree Removal Permit approved only after the parent permit's forestry review.",
      sources: [sources.colleyvilleForestry],
    },
    {
      title: "Critical root zones",
      text: "A preserved tree's critical root zone has a radius of one foot per inch of trunk diameter, so a 10-inch tree gets a 10-foot circle. Orange vinyl fencing at least 4 feet tall marks the zone, with bilingual Keep Out signs, and it must be installed and inspected before building, tree removal or grading permits are issued. Inside it: no equipment traffic or parking, no cleaning equipment, no digging, paving or grade change; utilities are bored underneath unless pre-approved, and irrigation isn't trenched across it.",
      sources: [sources.colleyvilleForestry],
    },
    {
      title: "Grading near preserved trees",
      text: "The residential guidelines allow limited encroachment: at least 75 percent of a preserved tree's critical root zone stays at natural grade, and no cut or fill over 2 inches goes closer to the trunk than half the root zone radius. Trees 3 inches or more in diameter outside the building pad stay on the lot and are protected during construction.",
      sources: [sources.colleyvilleDwelling],
    },
    {
      title: "Permits before site work",
      text: "No site work, including forms, lot grading, soil removal or dumping, brush clearing, tree removal or demolition, starts before a building or grading permit is issued, and a Grading and Earthwork Permit requires a drainage and erosion control plan. New homes need an engineered grading and drainage plan, erosion control maintained through the job, and permanent vegetation on at least 70 percent of the site at final lot grading inspection. Using a neighboring lot for access or storage takes the owner's permission and erosion control.",
      sources: [sources.colleyvilleDwelling, sources.colleyvilleFees],
    },
    {
      title: "Demolition",
      text: "A demolition permit is required to remove a dwelling or an accessory building over 120 square feet. Until it is issued, no demolition, tree removal, grading, excavation or staging of equipment and vehicles is allowed. The site plan shows trees within 50 feet of the work, the access and staging areas and any planned excavation, and tree fencing is installed and inspected first.",
      sources: [sources.colleyvilleDemolition],
    },
    {
      title: "City locates and ROW permits",
      text: "Colleyville isn't part of Texas811 for its water and sewer lines, so request those locates through the City's Citizen Self-Service portal and call Texas811 at least two business days ahead for other utilities. Contractors register a business in the portal, and franchise utility contractors also license, before applying for a commercial ROW permit; property owners use the residential permit. Commercial dumpsters on home projects come through the City's franchised hauler.",
      sources: [sources.colleyvilleRow, sources.colleyvilleRowTutorial, sources.colleyvilleDwelling, sources.texas811, sources.tshaColleyville, sources.censusColleyville],
    },
  ],
  faqs: [
    { question: "What are construction hours in Colleyville?", answer: "7 a.m. to 6 p.m. Monday through Saturday, including holidays. Sunday construction isn't allowed unless City Council grants a variance." },
    { question: "Is Colleyville part of Texas811?", answer: "Not for City water and sewer lines. Request those locates through the City's Citizen Self-Service portal, and call Texas811 at least two business days ahead for other utilities." },
    { question: "How big is a tree's critical root zone in Colleyville?", answer: "One foot of radius for every inch of trunk diameter. A 10-inch tree has a 10-foot root zone, fenced with orange fencing at least 4 feet tall before permits are issued." },
    { question: "Can I stage equipment before a Colleyville demolition permit?", answer: "No. Demolition, tree removal, grading, excavation and staging of equipment or vehicles all wait until the demolition permit is issued." },
  ],
  nearbyCities: ["grapevine", "southlake", "bedford", "euless", "hurst", "north-richland-hills", "fort-worth"],
  heroImage: {
    src: "/images/locations/colleyville-tx-construction-equipment-rental.webp",
    alt: "Compact track loader grading a cleared residential lot beside orange fencing around large oaks in Colleyville, Texas",
  },
  guides: [sitePrepGuide, boringGuideLink, utilityLocatesGuideLink],
};

export const universityPark: CityEntry = {
  name: "University Park",
  slug: "university-park",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "University Park is a 3.7-square-mile city five miles north of downtown Dallas, between Dallas and Highland Park.",
  metaDescription:
    "Construction equipment rentals in University Park, TX: compact equipment for teardown rebuilds on tight lots, with job site rules, ROW hours and City locates.",
  localIntro: [
    "University Park sits five miles north of downtown Dallas, bordered by Dallas on the north and east and by Highland Park on the south; together the two make up the Park Cities. It grew up around Southern Methodist University, and once Dallas annexed the land around it, the city stayed at about 3.7 square miles with few vacant lots.",
    "The Handbook of Texas counts it among the most densely populated cities in the state, at more than 6,800 people per square mile in 2020, when the Census counted 25,278 residents. Construction here mostly means replacing or remodeling houses on occupied blocks, and the City's job site rules read like a guide to working next door to neighbors.",
  ],
  useCaseContext: [
    "A typical project starts with demolition. A licensed plumber caps the sewer at or just inside the property line, a 6-foot construction fence with erosion control goes up on private property, and a rat abatement letter covers the week before demolition. Before final inspection, the lot is cleared and graded so it doesn't hold water.",
    "Compact equipment fits that work: mini excavators and small loaders that stay inside the fence, with deliveries that can't block lanes or alleys, rut the parkway or leave mud on the pavement. All eight immediate neighbors get notice before the job starts and again when machinery or concrete pours are coming.",
    "Utility work in streets and alleys falls under a separate right-of-way permit with its own weekday hours, and the City's stated policy is not to cut streets or sidewalks.",
  ],
  featuredEquipment: [
    { slug: "mini-excavator-rental", reason: "Foundations, sewer cap-offs and service lines on lots closed in by the job site fence." },
    { slug: "skid-steer-rental", reason: "Clearing and grading demolition lots so they don't hold water before final inspection." },
    { slug: "excavator-rental", reason: "House demolition once the pre-demolition inspection passes and the permit is issued." },
    { slug: "concrete-equipment-rental", reason: "Driveways and flatwork, with concrete pours announced to the neighbors ahead of time." },
    { slug: "compactor-rental", reason: "Backfilling bore pits, potholes and trenches in the right-of-way, which close daily." },
    { slug: "telehandler-rental", reason: "Lifting framing and roofing materials on tight lots where trucks can't block the street or alley." },
  ],
  siteConsiderations: [
    {
      title: "Construction hours",
      text: "Construction is permitted from 7 a.m. to 6 p.m. Monday through Saturday, except by special permission of the Community Development Director. It is prohibited on Sundays and on New Year's Day, Martin Luther King Jr. Day, Memorial Day, Juneteenth, July 4th, Labor Day, Thanksgiving, Christmas Eve and Christmas Day.",
      sources: [sources.upBuildingPermits, sources.upJobSite],
    },
    {
      title: "Job site rules",
      text: "Construction fences stay on the site, not on walks, alley pavement or neighboring property, and gates swing into the lot. Dumpsters come from the City's franchisee. Deliveries can't block lanes, alleys or driveways, rut the parkway or leave mud on the pavement. Before work starts, the builder sends the eight immediate neighbors a notice saying who is building and how to reach them, then follows up ahead of milestones such as machinery on site or concrete pours.",
      sources: [sources.upJobSite],
    },
    {
      title: "Demolition",
      text: "A licensed plumber caps the sewer at or just inside the property line so no large hole is left between the alley and the lot. The permit follows a pre-demolition inspection, a 6-foot fence with erosion control on private property, utilities disconnected at the source and a rat abatement letter covering the seven days just before demolition. City policy treats demolition of more than half of a structure as a complete demolition and rebuild, and nothing can be built over utility easements.",
      sources: [sources.upDemolition, sources.upBuildingPermits],
    },
    {
      title: "ROW permits and work hours",
      text: "A right-of-way permit is required before excavation, construction or installation in streets and alleys; apply at least 10 working days ahead and notify Public Works 48 hours before work. ROW work runs 7 a.m. to 6 p.m. Monday through Friday. Later work needs advance approval, Saturday work needs approval 24 hours ahead, directional boring is limited to those weekday hours, and there is no work on City holidays except emergencies.",
      sources: [sources.upRowCode, sources.upRowPermit],
    },
    {
      title: "Street cuts, bores and lane closures",
      text: "It is City policy not to cut streets or sidewalks; a cut needs Public Works approval first and prompt repair. Directional bores get a paint mark at each stem and depth at least every other stem. Lane closures on major thoroughfares are limited to 9 a.m. to 3:30 p.m. with arrow boards and 36-inch cones, and closing public property or right-of-way also takes a barricade application, with fees based on the area and days barricaded.",
      sources: [sources.upRowCode, sources.upRowPermit],
    },
    {
      title: "City locates and backfill",
      text: "Texas811 covers gas, electric and other utilities; the City locates its own water, sewer, traffic signal and fiber lines with two full business days' notice. Locates go stale, so call again after two weeks of continued work, and GIS maps or plans of record don't count as a locate. Bore pits, potholes and trenches in the right-of-way are backfilled daily, excavations left overnight get silt fence, and open holes get barricade fencing.",
      sources: [sources.upCallBeforeYouDig, sources.upRowCode, sources.texas811, sources.tshaUniversityPark, sources.censusUniversityPark],
    },
  ],
  faqs: [
    { question: "What are construction hours in University Park?", answer: "7 a.m. to 6 p.m. Monday through Saturday unless the Community Development Director grants special permission. There's no construction on Sundays or on listed holidays, which include Juneteenth and Christmas Eve." },
    { question: "Who marks City water and sewer lines in University Park?", answer: "The City does, along with traffic signal conduit and City fiber, with two full business days' notice. Call Texas811 for gas, electric and other utilities." },
    { question: "Can I cut a street in University Park?", answer: "Only with Public Works approval in advance. The City's policy is not to cut streets or sidewalks, so plan on boring and repair any approved cut promptly." },
    { question: "What comes before a demolition permit in University Park?", answer: "A sewer cap-off by a licensed plumber, a 6-foot fence with erosion control on the lot, utilities disconnected at the source, a pre-demolition inspection and a rat abatement letter for the seven days before demolition." },
  ],
  nearbyCities: ["irving", "farmers-branch", "richardson", "dallas"],
  heroImage: {
    src: "/images/locations/university-park-tx-construction-equipment-rental.webp",
    alt: "Mini excavator digging a foundation inside a construction fence on a narrow lot between brick homes in University Park, Texas",
  },
  guides: [excavatorSizeGuide, boringGuideLink, laneClosureGuideLink],
};

export const benbrook: CityEntry = {
  name: "Benbrook",
  slug: "benbrook",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Benbrook is at Interstate 20 and U.S. Highway 377, ten miles southwest of Fort Worth in southwestern Tarrant County.",
  metaDescription:
    "Construction equipment rentals in Benbrook, TX: mini excavators, saws and compactors for ROW and site work, with Water Authority locates and seasonal work hours.",
  localIntro: [
    "Benbrook sits where Interstate 20 meets U.S. Highway 377, ten miles southwest of Fort Worth in southwestern Tarrant County. The Handbook of Texas credits the completion of Benbrook Reservoir in the early 1950s with helping the town grow, from 617 residents in 1950 to 24,520 in the 2020 Census.",
    "Two details set Benbrook apart for equipment work. Water and sewer lines are located by the Benbrook Water Authority rather than through Texas811, and the City's construction hours change with daylight saving time.",
  ],
  useCaseContext: [
    "Excavation in City right-of-way starts with a permit application that asks for two copies of engineering plans, a traffic management plan, a stormwater pollution prevention plan and the one-call ticket number. The City's design standards put a right-of-way license ahead of the excavation permit.",
    "Street cuts are repaired to the regional NCTCOG specifications once the City inspector authorizes them, and franchise utilities go at least 2 feet below existing public lines, so bore and trench depths depend on what is already in the ground.",
    "On development sites of an acre or more, the City's stormwater criteria require sediment controls before any disturbance, so erosion control goes in before the first machine works the site.",
  ],
  featuredEquipment: [
    { slug: "mini-excavator-rental", reason: "Potholes and bore pits that confirm public line depths before franchise lines go 2 feet below." },
    { slug: "concrete-equipment-rental", reason: "Saw cuts and street-cut repairs built to NCTCOG Items 402 and 504." },
    { slug: "compactor-rental", reason: "Trench and street-cut backfill before the pavement is restored." },
    { slug: "excavator-rental", reason: "Public water, sewer and drainage for subdivisions during the weekday public-project hours." },
    { slug: "skid-steer-rental", reason: "Clearing sediment that leaves a site, which must be removed within seven days." },
    { slug: "trencher-rental", reason: "Franchise conduit and service runs in easements after both locate requests are marked." },
  ],
  siteConsiderations: [
    {
      title: "Construction hours",
      text: "Construction, including excavation and demolition, of buildings and other private structures is allowed Monday through Saturday from 7 a.m. to 6 p.m. during standard time and 7 a.m. to 8 p.m. during daylight saving time. Work on Sundays and federal holidays is prohibited.",
      sources: [sources.benbrookHours],
    },
    {
      title: "Public infrastructure hours",
      text: "Public projects, including subdivision public infrastructure, run Monday through Friday on the same seasonal schedule. Saturday work from 8 a.m. to 5 p.m. needs a request at least 48 hours ahead, an available City inspector, payment for the added inspection and the City Engineer's approval; Sundays and federal holidays are off-limits.",
      sources: [sources.benbrookHours],
    },
    {
      title: "Two locate requests",
      text: "The City's ROW excavation application notes that DIG TESS (Texas811) does not locate water, sanitary sewer or drainage facilities, and directs crews to the Benbrook Water Authority for water and sewer locates. Use Texas811 for the other utilities and put the one-call reference number on the application. New underground franchise utilities go at least 2 feet below existing public utilities.",
      sources: [sources.benbrookRowPermit, sources.texas811],
    },
    {
      title: "ROW license and excavation permit",
      text: "A permit is required before any excavation or street cut in City right-of-way, and a right-of-way license under Chapter 5.40 of the Municipal Code comes before the excavation permit is reviewed unless the City Manager approves otherwise. The application includes two copies of engineering plans, a traffic management plan and a stormwater pollution prevention plan, and the permit stays on the job site.",
      sources: [sources.benbrookDesignStandards, sources.benbrookRowPermit],
    },
    {
      title: "Street cut repair",
      text: "Once the excavation permit is approved and the Public Services Inspector authorizes the work, street cuts and repairs follow Items 402 and 504 of the NCTCOG Standard Specifications for Public Works Construction, Fourth Edition. Deviations need the inspector's approval, and the right-of-way is restored under Section 5.40.230 of the Municipal Code.",
      sources: [sources.benbrookDesignStandards],
    },
    {
      title: "Plans, drainage and erosion control",
      text: "Civil plans must be approved before a building permit when a private project adds impervious surface, builds fire lanes or changes drainage. On sites that disturb an acre or more, or part of a larger common plan, the iSWM Criteria Manual requires sediment controls for the first phase before any disturbance, cleanout at half capacity, and removal of sediment that leaves the site before the next rain and within seven days.",
      sources: [sources.benbrookPlanReview, sources.benbrookIswm, sources.tceqConstructionStormwater, sources.tshaBenbrook, sources.censusBenbrook],
    },
  ],
  faqs: [
    { question: "What are construction hours in Benbrook?", answer: "For private construction, 7 a.m. to 6 p.m. Monday through Saturday in standard time and 7 a.m. to 8 p.m. during daylight saving time. No work on Sundays or federal holidays." },
    { question: "Who locates water and sewer lines in Benbrook?", answer: "The Benbrook Water Authority. The City's ROW application notes that Texas811 doesn't locate water, sanitary sewer or drainage facilities, so plan on two requests." },
    { question: "Can public infrastructure crews work Saturdays in Benbrook?", answer: "From 8 a.m. to 5 p.m., if requested 48 hours ahead, a City inspector is available, the added inspection is paid for and the City Engineer approves." },
    { question: "How are street cuts repaired in Benbrook?", answer: "To Items 402 and 504 of the NCTCOG Standard Specifications, after the Public Services Inspector authorizes the cut, with restoration under Section 5.40.230 of the Municipal Code." },
  ],
  nearbyCities: ["burleson", "weatherford", "mansfield", "fort-worth"],
  heroImage: {
    src: "/images/locations/benbrook-tx-construction-equipment-rental.webp",
    alt: "Mini excavator potholing beside a saw-cut asphalt patch and cones on a suburban street in Benbrook, Texas",
  },
  guides: [utilityLocatesGuideLink, concreteGuideLink, boringGuideLink],
};

const skidSteerSizeGuideLink: CityGuideLink = {
  slug: "what-size-skid-steer-do-i-need",
  reason: "Rated operating capacity, width, lift height and hydraulic flow for choosing a skid steer or track loader.",
};

const powerLinesGuideLink: CityGuideLink = {
  slug: "working-near-overhead-power-lines",
  reason: "The Texas 6-foot rule, OSHA clearance tables and who to call before a boom or bed goes up near a line.",
};

const erosionGuideLink: CityGuideLink = {
  slug: "erosion-and-sediment-control",
  reason: "When the TCEQ construction stormwater permit applies, required controls, stabilization deadlines and inspections.",
};

const haulingGuideLink: CityGuideLink = {
  slug: "hauling-rental-equipment",
  reason: "Trailer brakes, license classes, tie-downs and size limits for towing a rental, and when to book delivery.",
};

export const forney: CityEntry = {
  name: "Forney",
  slug: "forney",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Forney is on U.S. Highway 80 about twenty-three miles east of Dallas in northwestern Kaufman County.",
  metaDescription:
    "Construction equipment rentals in Forney, TX: trenchers, mini excavators and compactors for US 80 growth, with early boring cutoffs, City locates and lime-treated streets.",
  localIntro: [
    "Forney is on U.S. Highway 80 about twenty-three miles east of Dallas, in northwestern Kaufman County. The Handbook of Texas describes the land the first settlers found as a broad expanse of blackland prairie, and it records 5,588 residents in 2000. The 2020 Census counted 23,455.",
    "That growth means new subdivision streets and a steady run of franchise utility work. Forney's own rules for both are unusually specific: boring stops in mid-afternoon, City lines are located on a separate request, and new streets sit on lime-treated subgrade.",
  ],
  useCaseContext: [
    "Franchise utilities and their subcontractors working in City right-of-way or easements use the City's Right-of-Way/Easement Use and Excavation Permit, which stays on site while work is underway. The form asks for a Texas811 confirmation number and the name of the OSHA competent person who will inspect trenches deeper than 5 feet, and plans are required whenever pavement will be cut.",
    "The permit's boring procedures reach past the street itself. The rig gets a daily inspection with a sign-off and a protective mat when it sits on pervious soil, every property along the route gets written notice before work, and existing services are checked on date-stamped video before and after the bore.",
    "On new streets, the Engineering Design Manual sets the earthwork: embankment compacted to 95 percent Standard Proctor at 2 percent or more above optimum moisture, lime-stabilized subgrade, and topsoil stripped and spread back at least 6 inches deep on lots, parkways and medians rather than hauled off as spoil.",
  ],
  featuredEquipment: [
    { slug: "trencher-rental", reason: "Neighborhood conduit runs, worked in phases so City and franchise locates stay current." },
    { slug: "mini-excavator-rental", reason: "Bore pits and potholes finished ahead of the 4 p.m. boring cutoff Monday through Thursday." },
    { slug: "compactor-rental", reason: "Trench backfill and embankment compacted on the wet side of optimum, as the City's notes require." },
    { slug: "wheel-loader-rental", reason: "Stockpiling stripped topsoil and spreading it back over lots, parkways and medians." },
    { slug: "skid-steer-rental", reason: "Finish grading parkways and drainage side slopes to the City's 4-to-1 limit." },
    { slug: "excavator-rental", reason: "Water, sewer and storm lines for new subdivisions, left open until a City inspector signs off." },
  ],
  siteConsiderations: [
    {
      title: "Construction hours",
      text: "In residential areas, construction is allowed from 7 a.m. to 6 p.m. Monday through Friday and 8 a.m. to 6 p.m. on Saturday, with none on Sundays or federal holidays. Commercial construction runs from 7 a.m. until sunset on weekdays and 8 a.m. until sunset on Saturday, and is prohibited on Sundays.",
      sources: [sources.forneyInspections],
    },
    {
      title: "Boring cutoffs and rig rules",
      text: "Under the City's right-of-way permit, boring isn't allowed after 4 p.m. Monday through Thursday, after noon on Friday, or at any time on weekends and City holidays. Each bore machine location keeps a 5-gallon bucket of absorbent, and a hydraulic fluid spill has to be reported to the City Fire Marshal immediately. The City can stop work on the spot if these conditions aren't met.",
      sources: [sources.forneyRowPermit],
    },
    {
      title: "City locates and Texas811",
      text: "City water and sewer locates are requested through the City's locate line, and the 48-hour response time starts only after a representative confirms the request. Work over a large area, such as fiber through a whole neighborhood, is located in phases, and on projects longer than two weeks both City and franchise locates have to be kept up to date. The permit also records the Texas811 confirmation number for the other operators.",
      sources: [sources.forneyRowPermit, sources.texas811],
    },
    {
      title: "Pavement cuts and restoration",
      text: "No pavement may be cut or repaired without prior notice to and inspection by a City Construction Inspector, and the contractor calls the inspector again when the work is done. Disturbed areas go back to their previous condition or better, restoration meets City design standards, and damage to right-of-way facilities is the contractor's responsibility.",
      sources: [sources.forneyRowPermit],
    },
    {
      title: "Encroachments in right-of-way and easements",
      text: "Placing a structure or improvement in City right-of-way or an easement takes an approved application and a license or encroachment agreement under Code sections 3.08.133 through 3.08.135 (Ordinance 24-21). The City Engineer can ask for reports on stormwater flows and drainage, and denies an application that would interfere with use of the easement, create a safety hazard or conflict with the City's plans for the right-of-way.",
      sources: [sources.forneyEncroachment],
    },
    {
      title: "Street subgrade and slopes",
      text: "The Engineering Design Manual puts streets and alleys on lime-stabilized subgrade with at least 6 percent lime and a plasticity index under 15, unless subgrade testing finds excessive sulfates. Public work can't be backfilled or covered before City inspection, two-way traffic stays open along the project, and side slopes of roadside \"daylight\" drainage can be no steeper than 4 to 1.",
      sources: [sources.forneyEds, sources.tshaForney, sources.censusForney],
    },
  ],
  faqs: [
    { question: "What are construction hours in Forney?", answer: "Residential areas: 7 a.m. to 6 p.m. weekdays and 8 a.m. to 6 p.m. Saturday, with no work on Sundays or federal holidays. Commercial construction: 7 a.m. to sunset weekdays and 8 a.m. to sunset Saturday, with no work on Sundays." },
    { question: "When does boring have to stop in Forney?", answer: "By 4 p.m. Monday through Thursday and by noon on Friday under the City's right-of-way permit. Boring isn't allowed on weekends or City holidays." },
    { question: "How do I get City utility locates in Forney?", answer: "Call the City's locate line on the right-of-way permit and wait for a representative to confirm; the 48-hour response time starts then. Texas811 covers the other operators, and the permit asks for that confirmation number." },
    { question: "What subgrade do new streets in Forney need?", answer: "Lime-stabilized subgrade with at least 6 percent lime and a plasticity index under 15, unless testing finds excessive sulfates. Embankment is compacted to 95 percent Standard Proctor at 2 percent or more above optimum moisture." },
  ],
  nearbyCities: ["mesquite", "rockwall", "seagoville", "terrell", "dallas"],
  heroImage: {
    src: "/images/locations/forney-tx-construction-equipment-rental.webp",
    alt: "Mini excavator beside a pit dug in a grass parkway next to a new sidewalk and curb in Forney, Texas",
  },
  guides: [boringGuideLink, utilityLocatesGuideLink, skidSteerSizeGuideLink],
};

export const corinth: CityEntry = {
  name: "Corinth",
  slug: "corinth",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Corinth is six miles southeast of Denton along the Interstate 35 corridor in Denton County.",
  metaDescription:
    "Construction equipment rentals in Corinth, TX: mini excavators, compactors and saws for right-of-way work, with a Friday-noon dig stop, 48-inch bores and median tree rules.",
  localIntro: [
    "Corinth is six miles southeast of Denton in Denton County. The Handbook of Texas ties its growth to development along Interstate 35 between Dallas and Denton, from 1,264 residents in 1980 to 11,325 in 2000; the 2020 Census counted 22,634.",
    "In a city that grew as a commuter suburb, much of the equipment work happens in streets, parkways and medians. Corinth's Public Right of Way Permitting and Construction Manual sets the terms for it: short digging days, deep bores and fences around median trees.",
  ],
  useCaseContext: [
    "Before any construction in City right-of-way or easements, a contractor registers as a right-of-way contractor, gets an approved permit through the City's Civic Access portal and completes all City water, sewer, utility and traffic line locates. The approved permit and plans stay on the job.",
    "Permit plans show bore lengths and depths, the City lines near the route and every tree and shrub in the right-of-way with its protection. Concrete streets and driveways are bored rather than cut, and an open-cut creek crossing needs a stormwater pollution prevention plan and 4 feet of clearance below the stream bed.",
    "The manual also covers cleanup. Boring mud and waste are trapped with a vacuum excavator or similar so they don't reach the street or storm drains, sediment is swept off pavement rather than washed into inlets, and bare ground is matted, hydromulched or sodded within 14 days after construction.",
  ],
  featuredEquipment: [
    { slug: "mini-excavator-rental", reason: "Potholes at every City line the route crosses, and bore pits set at least 5 feet off the roadway." },
    { slug: "compactor-rental", reason: "Trench and pit backfill in loose lifts no deeper than 5 inches, compacted to 95 percent Standard Proctor." },
    { slug: "concrete-equipment-rental", reason: "Full-depth saw cuts at existing joints where concrete removal is approved, and matching restoration." },
    { slug: "trencher-rental", reason: "Parkway conduit, which the manual sets at least 24 inches deep." },
    { slug: "skid-steer-rental", reason: "Daily debris removal and sweeping sediment off streets instead of washing it into drains." },
    { slug: "excavator-rental", reason: "Deeper crossings under water, sewer and storm mains with 2 feet of vertical clearance." },
  ],
  siteConsiderations: [
    {
      title: "Digging hours in the right-of-way",
      text: "Unless the City authorizes it in writing, excavation, trenching and boring in the right-of-way can't happen before 7 a.m., after 4:30 p.m. Monday through Thursday, or from 11:30 a.m. Friday until 7 a.m. Monday. The City may require overnight work to limit traffic disruption. After the permit is issued, give the City Engineer at least 48 hours' notice so an inspector can be assigned.",
      sources: [sources.corinthRowManual],
    },
    {
      title: "Thoroughfare peaks and public notice",
      text: "Work can't interfere with traffic on streets in the Thoroughfare Development Plan from 7 to 9 a.m. or 3 to 6 p.m. on weekdays, and a partly closed street reopens when work stops for the day. A closure lasting more than a day needs a 3-by-3-foot sign naming the provider, the contractor and a 24-hour contact, and work lasting more than two weeks needs notices posted on adjacent properties at least 72 hours ahead.",
      sources: [sources.corinthRowManual],
    },
    {
      title: "Bore depth and crossings",
      text: "Facilities under pavement go at least 48 inches below the top of pavement for the ultimate roadway width, and at least 24 inches deep in parkways. Crossings of water, sewer and drainage lines keep 2 feet of vertical clearance and are potholed and verified by a Public Works inspector before installation. Jetting and missile-type boring tools aren't allowed, and overcut bores are pressure grouted full length.",
      sources: [sources.corinthRowManual],
    },
    {
      title: "No cuts in new asphalt",
      text: "No pavement cuts are made for 60 months after an asphalt street is built, rebuilt or resurfaced more than an inch thick. Concrete driveways and streets are bored, and the bore has to be long enough for the ultimate roadway width in the City's Thoroughfare Plan where right-of-way allows.",
      sources: [sources.corinthRowManual],
    },
    {
      title: "Median trees and landscaping",
      text: "Trees in street medians are bored 48 inches below the ground, with entry and exit at least 24 inches outside the drip line. Work near any tree needs a temporary fence 12 inches outside the drip line that stays up, and stays closed, until the work is complete. The permittee pays for damaged landscaping and irrigation, and turf is replaced with matching sod.",
      sources: [sources.corinthRowManual],
    },
    {
      title: "Backfill and restoration",
      text: "Backfill starts right after installation, in loose lifts no deeper than 5 inches compacted to 95 percent of Standard Proctor density (ASTM D698) within 2 points of optimum moisture, or with 1,500 psi flowable fill. Tell the inspector 24 hours before backfill is complete. Holes are backfilled daily or protected to OSHA standards, and temporary patches use hot or cold mix asphalt, never gravel.",
      sources: [sources.corinthRowManual, sources.corinthRowPermitting, sources.corinthRowApplication, sources.tshaCorinth, sources.censusCorinth],
    },
  ],
  faqs: [
    { question: "When can I dig in Corinth's right-of-way?", answer: "From 7 a.m. to 4:30 p.m. Monday through Thursday and 7 to 11:30 a.m. on Friday, unless the City authorizes other times in writing. The City can also require overnight work." },
    { question: "How deep do bores have to be in Corinth?", answer: "At least 48 inches below the top of pavement under streets, measured for the ultimate roadway width, and at least 24 inches in parkways. Missile and jetting tools aren't allowed." },
    { question: "Can I cut a newly paved street in Corinth?", answer: "Not for 60 months after an asphalt street is built, rebuilt or resurfaced more than an inch thick. Concrete streets and driveways are bored." },
    { question: "What has to happen before right-of-way work starts in Corinth?", answer: "Register as a right-of-way contractor, get the permit through Civic Access, complete the City's water, sewer, utility and traffic locates along with Texas811, and give the City Engineer 48 hours' notice." },
  ],
  nearbyCities: ["denton", "lewisville", "flower-mound", "highland-village", "dallas"],
  heroImage: {
    src: "/images/locations/corinth-tx-construction-equipment-rental.webp",
    alt: "Mini excavator potholing in a grassy street median near a large live oak and orange fencing in Corinth, Texas",
  },
  guides: [boringGuideLink, laneClosureGuideLink, powerLinesGuideLink],
};

export const murphy: CityEntry = {
  name: "Murphy",
  slug: "murphy",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Murphy is on Farm Road 544 about five miles east of Plano in south central Collin County.",
  metaDescription:
    "Construction equipment rentals in Murphy, TX: mini excavators, trenchers and compactors for utility and site work, with City and NTMWD locates and no boring on Fridays.",
  localIntro: [
    "Murphy is on Farm Road 544 about five miles east of Plano in south central Collin County. The Handbook of Texas describes a railroad shipping point that became a commuter community for Plano and Richardson, with 3,099 residents in 2000. The 2020 Census counted 21,013.",
    "For equipment work in streets and easements, two details set Murphy apart: water and sewer locates involve both the City and the North Texas Municipal Water District, and the City's right-of-way permit form rules out boring on Fridays.",
  ],
  useCaseContext: [
    "The contractor doing the digging pulls the Right of Way/Easement Permit through the Customer Service Department, at least two City working days before the work. The permit isn't issued until the first line locate is complete, and work can't begin until the contractor has a copy.",
    "New development goes through civil plan review on the City's OpenGov portal, with a signed and sealed geotechnical report, a grading plan with no slope steeper than 4 to 1, interim drainage area maps for each phase of construction, a traffic control plan and erosion control details. The checklist puts the initial review at about three weeks.",
    "Murphy's noise article sets a nighttime cutoff rather than a daytime window: no commercial construction equipment, and no power equipment operated outdoors in residential zones, from 9 p.m. to 7 a.m.",
  ],
  featuredEquipment: [
    { slug: "mini-excavator-rental", reason: "Service repairs and potholes in utility easements once City and NTMWD locates are marked." },
    { slug: "trencher-rental", reason: "Franchise and irrigation runs scheduled inside the 14-day life of each City locate." },
    { slug: "compactor-rental", reason: "Trench backfill under the City's asphalt trench repair details for residential streets." },
    { slug: "excavator-rental", reason: "Storm sewer, detention and utility mains for development, built phase by phase." },
    { slug: "skid-steer-rental", reason: "Grading to the 4-to-1 maximum slope and placing erosion control measures." },
    { slug: "concrete-equipment-rental", reason: "Driveway returns, sidewalks and curb built to Murphy's standard construction details." },
  ],
  siteConsiderations: [
    {
      title: "Permit for streets and easements",
      text: "No person may install a utility or other encroachment, cut pavement or excavate in a public street, curb, easement or alley without a permit, applied for at least two City working days ahead except in an emergency (Code sec. 16.04.091). Work in state highway right-of-way needs a City permit in addition to the TxDOT permit, which is attached to the application.",
      sources: [sources.murphyRowCode, sources.murphyRowPermit],
    },
    {
      title: "City and NTMWD locates",
      text: "The permit form lists City of Murphy water and sewer locates and the North Texas Municipal Water District separately, along with notice to cable, gas, power and telephone operators through the one-call system. City locates and Public Works inspections need 48 hours' notice, not counting weekends and holidays, and each locate is good for 14 days, so longer jobs request new ones until final inspection.",
      sources: [sources.murphyRowPermit, sources.texas811],
    },
    {
      title: "No boring on Fridays",
      text: "The City's permit form states that no boring is permitted on Fridays, and it asks for the installation method, bore depth and line size. Street closures or obstructions need a lane closure plan, and the permit holder provides and maintains traffic warning devices under the current Texas Manual on Uniform Traffic Control Devices.",
      sources: [sources.murphyRowPermit],
    },
    {
      title: "Equipment noise at night",
      text: "The noise article prohibits operating equipment used in commercial construction, repair, alteration or demolition on buildings, structures, streets or alleys between 9 p.m. and 7 a.m. the next day. Power equipment operated outdoors in residential zones has the same cutoff.",
      sources: [sources.murphyNoise],
    },
    {
      title: "Civil plans before site work",
      text: "Civil construction plans need an approved construction plat or site plan first, then a sealed plan set with grading, drainage, utility, paving and traffic control sheets. Pavement sections show thickness, strength, subgrade and steel, with a detailed note on the pavement section when moisture conditioning is required.",
      sources: [sources.murphyCivilChecklist, sources.murphyStandards],
    },
    {
      title: "Grading, floodplain and trees",
      text: "Grading plans include cross sections showing how new grades tie into neighboring property, and drainage plans carry the FEMA flood map note for Collin County, and City and FEMA floodplain limits. Plan sets also include an approved tree survey, mitigation or preservation plan where it applies.",
      sources: [sources.murphyCivilChecklist, sources.tshaMurphy, sources.censusMurphy],
    },
  ],
  faqs: [
    { question: "Can I bore on a Friday in Murphy?", answer: "No. The City's Right of Way/Easement Permit form states that no boring is permitted on Fridays, so plan bores for Monday through Thursday." },
    { question: "Who locates water and sewer lines in Murphy?", answer: "The City, through its inspection line, and the North Texas Municipal Water District for its lines; both are listed on the permit form. Requests need 48 hours' notice and each locate is good for 14 days." },
    { question: "What hours can construction equipment run in Murphy?", answer: "The noise article bars commercial construction equipment from 9 p.m. to 7 a.m. the next day, and power equipment operated outdoors in residential zones in the same hours." },
    { question: "How far ahead do I apply for a right-of-way permit in Murphy?", answer: "At least two City working days before the work. The permit isn't issued until the first line locate is complete." },
  ],
  nearbyCities: ["plano", "wylie", "sachse", "dallas"],
  heroImage: {
    src: "/images/locations/murphy-tx-construction-equipment-rental.webp",
    alt: "Mini excavator digging in a grassy utility easement with marking flags beside wood privacy fences in Murphy, Texas",
  },
  guides: [utilityLocatesGuideLink, trencherGuideLink, sitePrepGuide],
};

export const ennis: CityEntry = {
  name: "Ennis",
  slug: "ennis",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Ennis is on Interstate 45 fourteen miles southeast of Waxahachie in southeastern Ellis County.",
  metaDescription:
    "Construction equipment rentals in Ennis, TX: loaders, rollers and concrete tools for new streets and utilities, with asphalt residential streets, lime mellowing and dig notices.",
  localIntro: [
    "Ennis is on Interstate 45 fourteen miles southeast of Waxahachie in southeastern Ellis County, with Bardwell Lake less than a mile south of the city limits. The Handbook of Texas traces it from a railroad division headquarters to an industrial city, and the 2020 Census counted 20,159 residents.",
    "The City's Infrastructure Design Standards, adopted in October 2024, shape what gets rented for new streets. Residential streets default to hot-mix asphalt over crushed base, and lime-treated subgrade has to rest before it is compacted.",
  ],
  useCaseContext: [
    "A residential street is at least 30 feet from back of curb to back of curb in a 50-foot right-of-way, built from a pavement design by a Texas professional engineer with a geotechnical report behind it. The section is 2½ inches of Type C hot-mix asphalt over at least 8 inches of flexible base, with base worked a foot past each side of the street, on lime-stabilized subgrade or added flexible base.",
    "Collector, commercial and industrial streets are concrete on 8 inches of lime-stabilized subgrade. Because sulfates may be present, the lime-treated area is kept moist for four days before it is remixed and compacted, and City inspectors may ask for proof rolling with a loaded tandem-axle dump truck.",
    "Testing is paid by the developer and done by a City-approved lab with current AASHTO accreditation, and no surface paving goes down until the subgrade and base pass density testing.",
  ],
  featuredEquipment: [
    { slug: "wheel-loader-rental", reason: "Moving flexible base for residential streets, at least 8 inches deep." },
    { slug: "compactor-rental", reason: "Remixed lime subgrade compacted to 95 percent after the four-day mellowing period." },
    { slug: "skid-steer-rental", reason: "Spreading base at the curb line and trimming parkways and lots around new streets." },
    { slug: "concrete-equipment-rental", reason: "Collector and commercial paving, with joints saw-cut within 24 hours of the pour." },
    { slug: "excavator-rental", reason: "Water lines with at least 40 inches of cover and sewer mains, inspected before backfill." },
    { slug: "mini-excavator-rental", reason: "Bore pits for cased crossings under roads and rail, built to the City's casing tables." },
  ],
  siteConsiderations: [
    {
      title: "Right-of-way permit and City locates",
      text: "A right-of-way construction permit covers building, expanding, maintaining or repairing facilities in, under or over public right-of-way. City facility locates have to be requested and verified by Public Works before the application goes in, the permit and the registration certificate stay on site, and locate marks come off when the work is done.",
      sources: [sources.ennisRowPermit],
    },
    {
      title: "Notices before digging",
      text: "Contact the City 48 hours before work starts. For street excavations or lane closures, notify the Police and Fire Departments through City dispatch 24 hours ahead. When excavation is next to an occupied property, the right-of-way user notifies the owner with a door hanger.",
      sources: [sources.ennisRowPermit],
    },
    {
      title: "Street cuts and TxDOT right-of-way",
      text: "City streets and curbs can't be cut without the Public Works Director's written approval. A public improvement in state right-of-way is permitted first by TxDOT's Dallas District, and a copy of that permit goes to the City before work begins.",
      sources: [sources.ennisDesignStandards],
    },
    {
      title: "Lime treatment and mellowing",
      text: "Lime-stabilized subgrade under concrete streets is treated at 6 percent lime by weight and mixed wet, then kept moist for four days or sealed with an approved emulsion. After that it is remixed and compacted to at least 95 percent of maximum density, from optimum to 3 percent above optimum moisture, 8 inches deep.",
      sources: [sources.ennisDesignStandards],
    },
    {
      title: "Concrete joints and opening to traffic",
      text: "Concrete street joints are saw-cut as soon as the concrete can take it without damage and no later than 24 hours after the pour, then sealed within 96 hours. New concrete streets stay closed to traffic for at least seven days unless the Public Works Director allows an earlier opening at 3,200 psi or more.",
      sources: [sources.ennisDesignStandards],
    },
    {
      title: "Utilities, inspection and after-hours work",
      text: "Utility construction starts only after drawings stamped by a Texas engineer are approved. Water lines up to 12 inches need at least 40 inches of cover, and lines are inspected before they are backfilled. When public improvement work runs after normal hours, on weekends or on holidays, the contractor pays the Public Works Inspector's overtime.",
      sources: [sources.ennisDesignStandards, sources.tshaEnnis, sources.censusEnnis],
    },
  ],
  faqs: [
    { question: "Are new residential streets in Ennis asphalt or concrete?", answer: "Hot-mix asphalt unless the Public Works Director approves otherwise: 2½ inches of Type C over at least 8 inches of flexible base, on lime-stabilized subgrade or more base." },
    { question: "Why does lime-treated subgrade sit for four days in Ennis?", answer: "The design standards call for a mellowing period because sulfates may be present. The treated area is kept moist for four days, then remixed and compacted." },
    { question: "Who do I notify before a street excavation in Ennis?", answer: "The City 48 hours before work starts, and the Police and Fire Departments through City dispatch 24 hours before a street excavation or lane closure. Occupied properties next to the dig get door hangers." },
    { question: "How soon can traffic use a new concrete street in Ennis?", answer: "After at least seven days, unless the Public Works Director approves an earlier opening once the concrete reaches 3,200 psi." },
  ],
  nearbyCities: ["waxahachie", "midlothian", "dallas"],
  heroImage: {
    src: "/images/locations/ennis-tx-construction-equipment-rental.webp",
    alt: "Compact track loader spreading crushed base beside a roller on a new residential street in Ennis, Texas",
  },
  guides: [sitePrepGuide, compactionGuideLink, concreteGuideLink],
};

export const seagoville: CityEntry = {
  name: "Seagoville",
  slug: "seagoville",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Seagoville is on Highway 175 about ten miles southeast of Mesquite in southeastern Dallas County.",
  metaDescription:
    "Construction equipment rentals in Seagoville, TX: excavators, saws and compactors for street and utility work, with sunset backfill, rush-hour closure limits and two-year warranties.",
  localIntro: [
    "Seagoville is on Highway 175 about ten miles southeast of Mesquite in southeastern Dallas County. The Handbook of Texas describes it as a suburban residential community; it had 10,823 residents in 2000, and the 2020 Census counted 18,446.",
    "Its right-of-way code is written around the end of the workday. Trenches stay short enough to backfill before sunset, roads reopen by sundown and broken pavement is off the street within a working day.",
  ],
  useCaseContext: [
    "Excavation, boring, lane closures and pavement cuts in Seagoville right-of-way need a permit from the right-of-way manager. Excavating a street at all takes the right-of-way manager's prior written approval, and the request describes the work and how the street will be restored.",
    "When a street is cut, concrete and asphalt get the same treatment: a saw cut across the full trench width, to full pavement depth or 6 inches, whichever is greater, and a second full-depth cut 12 inches parallel to the first. The right-of-way user warrants its repairs for two years.",
    "Barricading is either subcontracted to a firm that specializes in traffic control or done by employees whose qualifications the right-of-way manager approves before work starts, and barricades, plates and other devices carry the user's name.",
  ],
  featuredEquipment: [
    { slug: "excavator-rental", reason: "Water and sewer trenches opened no more than 200 feet ahead of the pipe." },
    { slug: "concrete-equipment-rental", reason: "Paired full-depth saw cuts 12 inches apart on concrete and asphalt streets." },
    { slug: "compactor-rental", reason: "Backfill near pavement to 95 percent of maximum density, after water and mud are out of the trench." },
    { slug: "mini-excavator-rental", reason: "Service connections and short trenches that can be closed the same day." },
    { slug: "skid-steer-rental", reason: "Clearing broken pavement and surplus material off the street within one working day." },
    { slug: "trencher-rental", reason: "Conduit runs sized to what a crew can trench and backfill before sunset." },
  ],
  siteConsiderations: [
    {
      title: "Excavation and boring hours",
      text: "Nonemergency excavation and boring in the right-of-way run from 7 a.m. to 30 minutes before sundown, Monday through Friday, with none on holidays. Saturday work needs the right-of-way manager's approval, with notice given and the inspection fee paid by noon on the Thursday before.",
      sources: [sources.seagovilleRowManagement],
    },
    {
      title: "Thoroughfare closures",
      text: "Except in an emergency, no thoroughfare may be closed on weekdays from 6:30 to 9 a.m. or 3:30 to 7 p.m., or outside the City's normal working hours, and every roadway is open to traffic by sunset the same day. Lane closures follow the TMUTCD with a lane closure exhibit, arrow boards or message boards may be required, and police and fire get 24 hours' notice.",
      sources: [sources.seagovilleRowTechnical],
    },
    {
      title: "Same-day trenching",
      text: "No trench may be opened farther than can be backfilled the same workday before sunset, or more than 200 feet ahead of the pipe, conduit or duct going into it, without the right-of-way manager's written approval. Excavated pavement, debris and surplus material come off the street within one working day.",
      sources: [sources.seagovilleRowTechnical],
    },
    {
      title: "Backfill",
      text: "Give the right-of-way manager at least an hour's notice before permanent backfill starts. Water and mud come out of the trench first, and backfill placed in rain is treated as temporary and replaced. Under or near pavement, backfill is compacted to 95 percent of maximum density at 2 percent below to 4 percent above optimum moisture (ASTM D698); traffic-bearing plates can cover a trench in the meantime.",
      sources: [sources.seagovilleRowTechnical],
    },
    {
      title: "Erosion, dust and fencing",
      text: "Excavations left overnight get construction fencing, erosion areas get silt fence until vegetation is back, and high-erosion areas need wire-backed silt fence. If dust leaves the site and becomes a nuisance, work stops until it is controlled.",
      sources: [sources.seagovilleRowTechnical],
    },
    {
      title: "Permit applications and start of work",
      text: "No cut, excavation, grading or other disturbance of the right-of-way happens without a permit, except emergency work. The application gives the location and approximate length and width of the excavation, whether a street cut runs parallel to or across the travel lanes, and the purpose, with plans that show existing improvements and the proposed work to scale. Work can't start until silt fence or other erosion control and the warning signs, cones and barricades are in place, and it has to finish within the time in the permit.",
      sources: [sources.seagovilleRowManagement, sources.seagovilleRowTechnical, sources.tshaSeagoville, sources.censusSeagoville],
    },
  ],
  faqs: [
    { question: "What hours can I dig in Seagoville's right-of-way?", answer: "From 7 a.m. to 30 minutes before sundown, Monday through Friday, except holidays. Saturday work needs approval and notice by noon the Thursday before." },
    { question: "When can a thoroughfare be closed in Seagoville?", answer: "Not on weekdays from 6:30 to 9 a.m. or 3:30 to 7 p.m., except in an emergency, and every roadway has to be open by sunset the same day." },
    { question: "How long can a trench stay open in Seagoville?", answer: "Only as far as the crew can backfill before sunset the same workday, and no more than 200 feet ahead of the pipe or conduit, unless the right-of-way manager approves otherwise in writing." },
    { question: "How are street cuts made in Seagoville?", answer: "With a full-width saw cut to full pavement depth or 6 inches, whichever is greater, and a second full-depth cut 12 inches parallel to it, on both concrete and asphalt. Repairs carry a two-year warranty." },
  ],
  nearbyCities: ["mesquite", "forney", "dallas"],
  heroImage: {
    src: "/images/locations/seagoville-tx-construction-equipment-rental.webp",
    alt: "Excavator laying large pipe in an open trench beside a road with steel plates on the sidewalk edge in Seagoville, Texas",
  },
  guides: [trenchSafetyGuideLink, laneClosureGuideLink, skidSteerSizeGuideLink],
};

export const saginaw: CityEntry = {
  name: "Saginaw",
  slug: "saginaw",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Saginaw is a commercial and residential city on State Highway 496 about ten miles northwest of Fort Worth in north central Tarrant County.",
  metaDescription:
    "Construction equipment rentals in Saginaw, TX: mini excavators, trenchers and compactors for right-of-way work under the City's 2026 rules on registration, preconstruction inspections and trenchless installs.",
  localIntro: [
    "Saginaw is a commercial and residential city on State Highway 496 about ten miles northwest of Fort Worth in north central Tarrant County. Three rail lines were built through the area in the 1880s, and around 1936 the Burrus Mill and Elevator Company opened what the Handbook of Texas calls the largest grain elevator in Texas at the time. The 2020 Census counted 23,890 residents.",
    "Right-of-way work here changed on September 15, 2026, when the City Council added Article XII, Construction Within Public Rights-of-Way, to Chapter 10 of the City Code. It sets up yearly registration, a construction permit, an on-site meeting with the inspector before any digging, and a preference for trenchless installation.",
  ],
  useCaseContext: [
    "Anyone placing facilities in Saginaw right-of-way registers with the City first, and every registration lapses on December 31. A residential property owner with proof of a homestead exemption pays no registration fee. Work done under a development permit, a City capital project or a building permit doesn't need the separate construction permit, and neither does maintenance that swaps equal parts in the same location.",
    "Article XII puts boring ahead of open trenching: permittees are obliged to use trenchless technology unless the City waives it, and Public Works' permit guidance says no open cutting happens without written authorization. The same guidance rules out missiles, requires street pads under every outrigger and keeps ditch lines at least 2 feet back from the curb, where irrigation lines run.",
    "Cleanup is part of the permit. Restoration under the new article covers sod or seed, leveled backhoe lines, removed locate flags and televising sanitary sewer service lines and storm laterals after the work to show they weren't damaged.",
  ],
  featuredEquipment: [
    { slug: "mini-excavator-rental", reason: "Bore pits and potholes dug after the pre-construction meeting, with locate flags left in place." },
    { slug: "trencher-rental", reason: "Short service runs the City has authorized in writing, kept 2 feet off the back of curb." },
    { slug: "compactor-rental", reason: "Backfill to 95 percent standard Proctor under a street or within 18 inches of one." },
    { slug: "skid-steer-rental", reason: "Hauling spoil out of the right-of-way and leveling backhoe lines before sod or seed." },
    { slug: "concrete-equipment-rental", reason: "Curb cut-outs for French drains, reinstalled with reinforcing steel doweled into the curb." },
    { slug: "excavator-rental", reason: "Longer utility trenches where the City has waived the trenchless requirement." },
  ],
  siteConsiderations: [
    {
      title: "Registration and permit timing",
      text: "Registration comes before any construction permit. The City reviews a permit submittal within ten working days, an application missing documents expires after 45 days, and a permit is void if work doesn't start within 60 days of issuance. In TxDOT right-of-way, an approved TxDOT permit filed with the City application serves as the City permit.",
      sources: [sources.saginawRowOrdinance],
    },
    {
      title: "Pre-construction inspection and notice",
      text: "No work starts until the permit is issued and an on-site pre-construction inspection with the City inspector has been scheduled and approved. Utilities the City doesn't own are marked before that meeting, City line locates are scheduled at it, and the permittee brings the one-call ticket number. Neighbors next to the work get a letter or door hanger at least 48 hours ahead.",
      sources: [sources.saginawRowOrdinance, sources.utilitiesCode251],
    },
    {
      title: "Working and inspection hours",
      text: "Standard right-of-way hours are 7 a.m. to 7 p.m. Monday through Friday and 9 a.m. to 5 p.m. Saturday. Work the City has to inspect or monitor runs 7 a.m. to 4 p.m. Monday through Thursday and 7 to 11 a.m. Friday unless other hours are approved; inspections outside that window are requested in writing by 4 p.m. at least three days ahead, and the permittee pays the overtime.",
      sources: [sources.saginawRowOrdinance],
    },
    {
      title: "Lane closures and open cuts",
      text: "Lane closures on arterial streets in the thoroughfare plan are limited to 9 a.m. to 3 p.m., and closures in school zones to 9 a.m. to 3:30 p.m. No more than half the roadway may be opened at once without City permission and an approved traffic control plan, and a cut left open after 4 p.m. gets barricades or fencing with lights on both sides, or steel plates. Projects longer than 1,000 lineal feet post a 3-by-3-foot sign naming the permittee.",
      sources: [sources.saginawRowOrdinance],
    },
    {
      title: "Depth, clearances and backfill",
      text: "New facilities go at least 24 inches deep unless the City approves otherwise, with 2 feet of vertical clearance where they cross water, sewer or storm lines and 3 feet of horizontal clearance where they run parallel to a main. Electrical conduit goes on the opposite side of the street from water lines. Locates from GIS maps or plans don't count, and the City can require potholing or hand digging to confirm a line.",
      sources: [sources.saginawRowOrdinance],
    },
    {
      title: "Erosion control and restoration",
      text: "Erosion controls go in before construction starts, with silt fence around any excavation left open overnight and backed silt fence in high-erosion areas. Restoration is due within 60 calendar days of completion, and for two years afterward the City can require more work on surfaces, base, irrigation or landscaping that didn't hold up.",
      sources: [sources.saginawRowOrdinance, sources.saginawRowPermit, sources.tshaSaginaw],
    },
  ],
  faqs: [
    { question: "Do I need to register before working in Saginaw's right-of-way?", answer: "Yes. Users and contractors register with the City each year, and registrations expire December 31. A residential owner with proof of a homestead exemption pays no registration fee." },
    { question: "When can work start under a Saginaw right-of-way permit?", answer: "After the permit is issued and an on-site pre-construction inspection with the City inspector has been scheduled and approved. Bring the one-call ticket number to that meeting." },
    { question: "Can I open-cut a street or yard in Saginaw's right-of-way?", answer: "Only with written authorization from Public Works. The City's right-of-way article obliges permittees to use trenchless methods unless the City waives that requirement." },
    { question: "What hours does Saginaw allow for inspected work?", answer: "Work that needs a City inspector runs 7 a.m. to 4 p.m. Monday through Thursday and 7 to 11 a.m. Friday. Other right-of-way work can run 7 a.m. to 7 p.m. weekdays and 9 a.m. to 5 p.m. Saturday." },
  ],
  nearbyCities: ["fort-worth", "haltom-city", "keller", "north-richland-hills", "dallas"],
  heroImage: {
    src: "/images/locations/saginaw-tx-construction-equipment-rental.webp",
    alt: "Mini excavator with a spoil pile on boards in a grassy parkway between the sidewalk and street in Saginaw, Texas",
  },
  guides: [boringGuideLink, utilityLocatesGuideLink, erosionGuideLink],
};

export const terrell: CityEntry = {
  name: "Terrell",
  slug: "terrell",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Terrell is on U.S. Highway 80 and State Highways 34 and 205, about thirty miles east of Dallas in northern Kaufman County.",
  metaDescription:
    "Construction equipment rentals in Terrell, TX: compactors, excavators and loaders for street and utility work where sulfate soils keep lime off public improvements.",
  localIntro: [
    "Terrell is on U.S. Highway 80 and State Highways 34 and 205, about thirty miles east of Dallas in northern Kaufman County. It grew up along the Texas and Pacific Railway in the 1870s, and the Handbook of Texas lists a 2020 population of 17,465.",
    "Soil chemistry sets the ground rules. The City's December 2022 Terrell Construction Standards and Specifications (TCSS) say sulfates are present throughout Terrell, and lime can't be used to stabilize subgrade for public improvements.",
  ],
  useCaseContext: [
    "Every development and City project starts with a geotechnical report that tests for sulfates and gives plasticity index, moisture content and subgrade recommendations. Lime on private parts of a development has to be shown acceptable for the sulfate levels found, it's never used under fire lanes or access easements, and private paving placed on compacted natural soil where the report recommended lime gets at least 2 more inches of pavement.",
    "The City's compaction target is 95 percent standard Proctor density at a moisture content at least 2 percent above optimum, for embankment, subgrade and water line backfill alike. On clay soils that puts moisture control and roller choice at the center of earthwork.",
    "Inspection sets the pace. Nothing is backfilled or covered until a City representative has inspected it, and work that needs inspection on a weekend or City holiday takes a written request at least 72 hours ahead, by Wednesday at noon.",
  ],
  featuredEquipment: [
    { slug: "compactor-rental", reason: "Padfoot rollers for clay subgrade at 95 percent density and 2 percent or more above optimum moisture." },
    { slug: "excavator-rental", reason: "Water main trenches with at least 48 inches of cover, or deeper to clear existing utilities." },
    { slug: "skid-steer-rental", reason: "Stripping and stockpiling topsoil, which the TCSS requires be removed and kept separate." },
    { slug: "wheel-loader-rental", reason: "Moving embankment fill and excess excavation off the right-of-way on subdivision streets." },
    { slug: "concrete-equipment-rental", reason: "Street cuts that franchise utilities need a City permit for before breaking pavement." },
    { slug: "mini-excavator-rental", reason: "Service taps and digs around existing lines the contractor must verify before excavating." },
  ],
  siteConsiderations: [
    {
      title: "Sulfates and lime",
      text: "Testing for sulfates is a required part of the geotechnical report, and the TCSS states that lime can't be used for public improvements; any use must be approved by the City Engineer or a designee. Plan subgrade work on public streets without lime treatment unless the City approves something else.",
      sources: [sources.terrellTcss],
    },
    {
      title: "Construction hours",
      text: "Construction may not start before 7 a.m. on weekdays or continue after 6 p.m. without City permission. Saturday work can't start before 8 a.m., and Sunday work is prohibited without special permission. Work that needs City inspection on a Saturday, Sunday or City holiday requires a written request at least 72 hours ahead, by noon Wednesday, and City approval.",
      sources: [sources.terrellTcss],
    },
    {
      title: "Compaction and testing",
      text: "Embankment, subgrade and treated soils are compacted to at least 95 percent standard Proctor density at 2 percent or more above optimum moisture. Developers hire an independent testing lab approved by the City, results go to the City within three days of testing, and failed tests mean retesting at the contractor's cost.",
      sources: [sources.terrellTcss],
    },
    {
      title: "Trench safety and power lines",
      text: "Trenching and excavation follow OSHA standards, and a trench safety plan prepared by a professional engineer licensed in Texas goes to the City. The general notes bar any work within 6 feet of high-voltage lines and require work near power lines to be flagged and barricaded.",
      sources: [sources.terrellTcss],
    },
    {
      title: "Streets and right-of-way permits",
      text: "Franchise utilities and their contractors get a street cut permit before disturbing pavement in public right-of-way. The Engineering Department's right-of-way and excavation permit asks whether the job includes a bore or a pavement cut, requires an 811 call and a copy of the permit on site, and holds work to the TCSS and NCTCOG standards. Streets stay passable to residents and are backfilled and made passable at the end of each day.",
      sources: [sources.terrellRowPermit, sources.terrellTcss, sources.texas811],
    },
    {
      title: "Erosion control and slopes",
      text: "Contractors follow the project's stormwater pollution prevention plan, and silt fence comes out before final acceptance. Street rights-of-way, finished slopes steeper than 6:1 and ditch and swale flow lines are covered with erosion control matting, and roadside ditch slopes steeper than 6:1 are solid-block sodded with Bermuda grass.",
      sources: [sources.terrellTcss, sources.tshaTerrell],
    },
  ],
  faqs: [
    { question: "Can lime be used to stabilize subgrade in Terrell?", answer: "Not for public improvements. The City's standards say sulfates are present throughout Terrell, and lime on private portions of a development has to be shown acceptable for the sulfate levels in the geotechnical report." },
    { question: "What hours can construction run in Terrell?", answer: "From 7 a.m. to 6 p.m. on weekdays unless the City permits otherwise, and from 8 a.m. on Saturday. Sunday work needs special permission." },
    { question: "Can I get a weekend inspection in Terrell?", answer: "Only with a written request at least 72 hours ahead, by Wednesday at noon, and approval from the City." },
    { question: "Who prepares a trench safety plan for a Terrell project?", answer: "A professional engineer licensed in Texas, and the plan is provided to the City before trenching." },
  ],
  nearbyCities: ["forney", "mesquite", "rockwall", "dallas"],
  heroImage: {
    src: "/images/locations/terrell-tx-construction-equipment-rental.webp",
    alt: "Single-drum roller and track loader working a wide graded clay site at sunset in Terrell, Texas",
  },
  guides: [compactionGuideLink, trenchSafetyGuideLink, erosionGuideLink],
};

export const anna: CityEntry = {
  name: "Anna",
  slug: "anna",
  nearbyArea: "US-75 continues north across the Red River to Durant. For a job on the Oklahoma side, see [who rents equipment in Southern Oklahoma](/locations/oklahoma/southern-oklahoma).",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Anna is on State Highway 5 and Farm Road 455 about eleven miles northeast of McKinney in north central Collin County.",
  metaDescription:
    "Construction equipment rentals in Anna, TX: mini excavators, compactors and saws for right-of-way work with City locates outside 811, hand-dug potholes and lab-tested backfill.",
  localIntro: [
    "Anna is on State Highway 5 and Farm Road 455 about eleven miles northeast of McKinney in north central Collin County. The town was platted in 1883 and incorporated in 1913, and the Handbook of Texas lists 16,896 residents in the 2020 Census.",
    "Right-of-way work runs through the City's own permit and locate process. City water and sewer lines aren't marked through 811, so a crew needs an approved permit, an 811 ticket and a City locate before breaking ground.",
  ],
  useCaseContext: [
    "The City's Line Locates page explains the order: get an active City right-of-way permit or TxDOT permit, call 811 for other utilities, then submit a City locate request with the permit, the 811 ticket number and an aerial map of the work area. City locates can take up to 48 business hours and must be finished before any work in right-of-way or water and sewer easements.",
    "The permit packet is specific about how City lines are found. Crews hand dig to verify City utilities before heavy equipment works near them, all City infrastructure is potholed before boring, and potholing with an excavator is prohibited. City staff are on site when boring near water lines 12 inches or larger.",
    "Anna's right-of-way article states a policy of not cutting streets or sidewalks, and the City also has North Texas Municipal Water District lines throughout town. Expect bores, careful pits and lab-tested backfill rather than open cuts.",
  ],
  featuredEquipment: [
    { slug: "mini-excavator-rental", reason: "Bore pits dug after City lines are hand-verified, never used for the potholing itself." },
    { slug: "compactor-rental", reason: "Lifts tested every foot in excavations deeper than 3 feet, at 95 or 90 percent density." },
    { slug: "concrete-equipment-rental", reason: "Cores and cuts that are plated if not poured the same day and repaired within 14 days." },
    { slug: "trencher-rental", reason: "Conduit kept at least 3 feet from water and sewer mains, or 5 feet from lines over 12 inches." },
    { slug: "skid-steer-rental", reason: "Leveling tread impressions and restoring the right-of-way within 10 working days." },
    { slug: "generator-rental", reason: "Power for slurry vacuums and lights on bores that have to stop by 5 p.m." },
  ],
  siteConsiderations: [
    {
      title: "City locates",
      text: "The City of Anna isn't part of 811 for its own lines. A locate request needs the approved right-of-way or TxDOT permit, the 811 ticket number and an aerial map; locates can take up to 48 business hours and must be complete before work in right-of-way or water and sewer easements. Keep the permit and the locate work order on site.",
      sources: [sources.annaLineLocates, sources.texas811],
    },
    {
      title: "Hours and lane closures",
      text: "Right-of-way work runs 7 a.m. to 7 p.m. Monday through Friday, with Saturdays only by prior approval, and no boring after 5 p.m. on weekdays. Lane closures need an approved traffic control plan and run only from 9 a.m. to 3:30 p.m.; arrow boards are required on arterial and collector closures, with 36-inch cones.",
      sources: [sources.annaRowPermit, sources.annaRowCode],
    },
    {
      title: "Potholing and boring",
      text: "All City infrastructure is potholed before boring, and an excavator can't be used to pothole. Bore marks go at each stem with depth marked at least every other stem, boring slurry is vacuumed and kept out of the storm system, and bore pits and potholes are backfilled daily to 90 percent standard Proctor or covered.",
      sources: [sources.annaRowPermit, sources.annaRowCode],
    },
    {
      title: "Backfill testing",
      text: "Excavations deeper than 3 feet need lab reports showing 95 percent density, within 4 percent of optimum moisture, under existing or future paving and 90 percent elsewhere. Each foot of backfill is tested, so a 9-foot excavation takes nine tests, and the reports are signed by a professional engineer.",
      sources: [sources.annaRowPermit],
    },
    {
      title: "Cuts, cores and restoration",
      text: "A core or cut that isn't poured the same day is plated right away, voids are filled with self-compacting material and the repair is made within 14 days. Forms are inspected before paving, locate flags and paint are removed, sidewalks are power-washed and the right-of-way is restored within 10 working days.",
      sources: [sources.annaRowPermit],
    },
    {
      title: "Notice, signs and stormwater",
      text: "Adjacent occupants get written notice before work, and projects longer than seven days post a 3-by-3-foot sign 48 hours ahead. The City won't accept operational control under the state construction stormwater permit for franchise work, asks for a copy of the SW3P and notice of intent, and requires a City-issued fire hydrant meter for any hydrant water.",
      sources: [sources.annaRowPermit, sources.annaRowCode, sources.tshaAnna],
    },
  ],
  faqs: [
    { question: "Does 811 mark City of Anna water and sewer lines?", answer: "No. The City handles its own locates. Submit a City locate request with the approved permit, the 811 ticket number and an aerial map, and allow up to 48 business hours." },
    { question: "Can I pothole with an excavator in Anna?", answer: "No. The City's permit requires hand digging to verify City utilities, all City infrastructure potholed before boring, and prohibits using an excavator for potholing." },
    { question: "What hours can I bore in Anna's right-of-way?", answer: "Right-of-way work runs 7 a.m. to 7 p.m. on weekdays, but boring stops at 5 p.m. Saturday work needs prior approval." },
    { question: "How much compaction testing does Anna require?", answer: "For excavations deeper than 3 feet, a lab test for each foot of backfill, at 95 percent density under paving and 90 percent elsewhere, in reports signed by a professional engineer." },
  ],
  nearbyCities: ["mckinney", "allen", "prosper", "melissa", "dallas"],
  heroImage: {
    src: "/images/locations/anna-tx-construction-equipment-rental.webp",
    alt: "Trailer-mounted vacuum excavator beside a round test hole in a grass parkway on a new street in Anna, Texas",
  },
  guides: [utilityLocatesGuideLink, boringGuideLink, compactionGuideLink],
};

export const highlandVillage: CityEntry = {
  name: "Highland Village",
  slug: "highland-village",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Highland Village is a residential city near Interstate 35E and Farm Road 407 on Lewisville Lake in southern Denton County.",
  metaDescription:
    "Construction equipment rentals in Highland Village, TX: telehandlers, mini excavators and compactors for home and utility work with weekday-only deliveries and no Friday-afternoon digging.",
  localIntro: [
    "Highland Village is near Interstate 35E and Farm Road 407 about ten miles southeast of Denton, on the shore of Lewisville Lake in southern Denton County. The Handbook of Texas describes a mostly upscale residential city incorporated in the early 1960s, with 15,899 residents in the 2020 Census.",
    "Most jobs are on built-out residential streets: additions, rebuilds, pools and utility repairs. The City's construction-site rules are written for that, with weekday-only material deliveries and a weekend pause on excavation that starts Friday at noon.",
  ],
  useCaseContext: [
    "The City's code treats building or excavation work outside 7 a.m. to 7 p.m. Monday through Friday and 9 a.m. to 5 p.m. Saturday as a nuisance, and no construction is allowed on Sundays or City holidays. Material deliveries are limited to 7 a.m. to 7 p.m. Monday through Friday, so a telehandler, a load of trusses or a rental drop-off doesn't arrive on Saturday.",
    "Excavation has a shorter week. The City's Construction Sites page says no excavation is allowed after noon on Friday until 7 a.m. Monday, which moves foundation digs, pool excavations and trenching to Monday through Friday morning.",
    "Builders and owners share responsibility for the site. The code requires erosion control measures as the site's plans prescribe, trash kept in approved receptacles, restroom facilities for workers and a stabilized site when work ends, and the City can withhold further permits on a site that isn't kept to those rules.",
  ],
  featuredEquipment: [
    { slug: "telehandler-rental", reason: "Setting trusses and sheathing on additions and rebuilds, with deliveries on weekdays only." },
    { slug: "mini-excavator-rental", reason: "Pool digs, footings and service trenches finished before noon on Friday." },
    { slug: "compactor-rental", reason: "Cement-stabilized sand in 6-inch lifts at 95 percent density in street cuts." },
    { slug: "concrete-equipment-rental", reason: "Saw-cutting pavement edges and placing concrete-treated base under street patches." },
    { slug: "skid-steer-rental", reason: "Grading and stabilizing a residential lot at the end of each phase." },
    { slug: "scissor-lift-rental", reason: "Interior framing and finishes that can continue after hours when screened from view." },
  ],
  siteConsiderations: [
    {
      title: "Construction and delivery hours",
      text: "Building or excavation work outside 7 a.m. to 7 p.m. Monday through Friday and 9 a.m. to 5 p.m. Saturday is a nuisance under the City code, and there's no construction on Sundays or City holidays. Material deliveries are allowed only from 7 a.m. to 7 p.m. Monday through Friday. Interior work can continue outside those hours, except Sundays, if it's screened from view.",
      sources: [sources.highlandVillageSiteCode, sources.highlandVillageConstructionSites],
    },
    {
      title: "Friday-noon excavation cutoff",
      text: "The City's Construction Sites page states that no excavation is allowed after noon on Friday until 7 a.m. Monday. In the right-of-way, the excavation code also bars digging within 50 feet of a City utility line from 5 p.m. to 7 a.m. Monday through Thursday, from noon Friday to 7 a.m. Monday, and on holidays.",
      sources: [sources.highlandVillageConstructionSites, sources.highlandVillageExcavationCode],
    },
    {
      title: "Street excavation permits and bores",
      text: "Excavating in a City street needs a street excavation permit. Street crossings are bored unless the City approves an open cut for a connection or repair, for grade, or in an emergency, and utilities are located with 48 working hours' notice before digging. The fire and police departments are notified before a street is blocked.",
      sources: [sources.highlandVillageExcavationCode, sources.utilitiesCode251],
    },
    {
      title: "Open-cut repairs",
      text: "Approved open cuts are saw-cut. Backfill from the pipe to 12 inches below the surface is stabilized wash sand with five bags of portland cement per cubic yard, placed in 6-inch lifts compacted to 95 percent, topped with 8 inches of concrete-treated base and 4 inches of hot-mix asphalt laid in 2-inch lifts.",
      sources: [sources.highlandVillageExcavationCode],
    },
    {
      title: "Barricade plans and peak hours",
      text: "A barricade plan is filed with the City at least five business days before work that obstructs a street, and the City has five business days to decide. Minor utility work isn't allowed during the 7 to 9 a.m. and 4 to 6 p.m. peaks without approval, and the City can require equipment be kept out of travel lanes or the work plated during peak and night hours.",
      sources: [sources.highlandVillageBarricadeCode],
    },
    {
      title: "Erosion control and site upkeep",
      text: "Owners and contractors maintain the erosion controls the site plans prescribe and leave the site stabilized. Trash goes in approved receptacles, workers have restroom facilities, and the City can withhold permits for a site that doesn't meet these rules.",
      sources: [sources.highlandVillageSiteCode, sources.tshaHighlandVillage],
    },
  ],
  faqs: [
    { question: "Can I dig on a Friday afternoon in Highland Village?", answer: "No. The City's Construction Sites page states that no excavation is allowed after noon on Friday until 7 a.m. Monday." },
    { question: "When can equipment and materials be delivered in Highland Village?", answer: "Monday through Friday from 7 a.m. to 7 p.m. The City code doesn't allow material deliveries on weekends." },
    { question: "Do street crossings have to be bored in Highland Village?", answer: "Yes, unless the City approves an open cut for a connection or repair, for grade, or in an emergency. Open cuts are saw-cut and backfilled with cement-stabilized sand." },
    { question: "How far ahead do I file a barricade plan in Highland Village?", answer: "At least five business days before the work. The City has up to five business days to approve or deny it." },
  ],
  nearbyCities: ["lewisville", "flower-mound", "corinth", "denton", "dallas"],
  heroImage: {
    src: "/images/locations/highland-village-tx-construction-equipment-rental.webp",
    alt: "Telehandler beside a framed two-story house with lake water visible through the trees in Highland Village, Texas",
  },
  guides: [telehandlerForkliftGuideLink, boringGuideLink, haulingGuideLink],
};

export const redOak: CityEntry = {
  name: "Red Oak",
  slug: "red-oak",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Red Oak is on Interstate 35E about twenty miles south of Dallas in northern Ellis County.",
  metaDescription:
    "Construction equipment rentals in Red Oak, TX: mini excavators, compactors and trenchers for right-of-way work with registration, Quality Level A utility verification and 8-to-5 boring hours.",
  localIntro: [
    "Red Oak is on Interstate 35E about twenty miles south of Dallas in northern Ellis County. It takes its name from Red Oak Creek, incorporated in 1949, and the Handbook of Texas lists 14,222 residents in the 2020 Census.",
    "Its right-of-way rules ask for more than a locate ticket. Before excavating or boring, a permit holder physically verifies the horizontal and vertical position of affected facilities to federal Subsurface Utility Engineering Quality Level A standards.",
  ],
  useCaseContext: [
    "Utility providers and their contractors register with Public Works before applying for a right-of-way permit. Registration is free, needs at least one contact address in Dallas–Fort Worth and expires December 31 of the following year. Permit applications go in at least 10 business days before work, with two sets of plans at one inch to 50 feet.",
    "After approval, Public Works coordinates the schedule, means and methods, traffic control and erosion control with the contractor on site, by phone or at a preconstruction meeting. Work that blocks a street, alley or sidewalk for less than four hours can go ahead without an excavation permit if the City has approved a traffic control plan for it and received written notice.",
    "Red Oak's working window is shorter than in many DFW suburbs: right-of-way work and directional boring run 8 a.m. to 5 p.m., Monday through Friday, unless approved in advance.",
  ],
  featuredEquipment: [
    { slug: "mini-excavator-rental", reason: "Test holes that expose lines to Quality Level A before bores and trenches start." },
    { slug: "compactor-rental", reason: "Backfill under streets tested to 95 percent density by a laboratory." },
    { slug: "trencher-rental", reason: "Conduit installed at the depth the Public Works director approves." },
    { slug: "concrete-equipment-rental", reason: "Concrete caps used in place of compaction testing where the director approves." },
    { slug: "skid-steer-rental", reason: "Removing excavated material promptly and leveling trenches and backhoe lines." },
    { slug: "generator-rental", reason: "Lights on barricades both sides of a cut left open after 6 p.m." },
  ],
  siteConsiderations: [
    {
      title: "Registration and permits",
      text: "Register with Public Works before applying; registration is free and expires December 31 of the following year. Submit the right-of-way permit at least 10 business days ahead, with two sets of engineering plans at one inch to 50 feet and copies of any state or federal permits. The City has 10 days to review, and the permit expires on the completion date.",
      sources: [sources.redOakRowInstructions, sources.redOakExcavationPermit],
    },
    {
      title: "Quality Level A verification",
      text: "Before excavating or boring, the permit holder physically verifies the horizontal and vertical location of all affected facilities using methods that meet federal Subsurface Utility Engineering Quality Level A standards; work involving only lane closures is the exception. Line locates come from every affected utility, and GIS maps or record plans don't satisfy that requirement.",
      sources: [sources.redOakRowCode],
    },
    {
      title: "Notice before work",
      text: "Call the notification center under Utilities Code chapter 251 before excavating, drilling, boring, jacking or open cutting. At least 48 hours before starting, give Public Works the ticket number, the exact dates and times of work and a contact who'll be available throughout. A 3-by-3-foot sign naming the contractor and permit holder goes up 24 hours before work begins.",
      sources: [sources.redOakRowCode, sources.utilitiesCode251],
    },
    {
      title: "Hours and closures",
      text: "Except in emergencies, right-of-way work and directional boring run 8 a.m. to 5 p.m. Monday through Friday, with no work on City holidays; anything after 6 p.m. or outside normal hours is approved by Public Works 24 hours in advance. Lane closures on major thoroughfares are limited to 8:30 a.m. to 4 p.m. and need an arrow board and 36-inch cones, and a cut left open after 6 p.m. has barricades with lights on both sides.",
      sources: [sources.redOakRowCode],
    },
    {
      title: "Backfill and depth",
      text: "Backfill under a City street is compacted to 95 percent density, confirmed by a testing lab, and elsewhere meets NCTCOG specifications. With the director's approval, a concrete cap meeting NCTCOG section 6.5.2(d) can replace the compaction testing. New facilities go at the minimum depth the director approves, and no more than half the roadway may be opened at once.",
      sources: [sources.redOakRowCode],
    },
    {
      title: "Stormwater and restoration",
      text: "Permit holders show Public Works that a stormwater pollution prevention plan was filed with the state, or that one isn't required, and follow erosion control guidelines. Afterward, bore pits, potholes and trenches are backfilled or plated, ground cover is replaced by sod or seed and sprinkler systems are restored.",
      sources: [sources.redOakRowCode, sources.tshaRedOak],
    },
  ],
  faqs: [
    { question: "Do I need to register before working in Red Oak's right-of-way?", answer: "Yes. Utility providers and contractors register with Public Works first. Registration is free and expires December 31 of the following year." },
    { question: "What does Quality Level A mean for a Red Oak permit?", answer: "Before excavating or boring, the permit holder physically verifies each affected facility's horizontal and vertical location, usually by exposing it, to federal Subsurface Utility Engineering Quality Level A standards." },
    { question: "What hours can I bore in Red Oak?", answer: "Directional boring is permitted Monday through Friday from 8 a.m. to 5 p.m. unless Public Works approves other hours in advance. No work is done on City holidays except emergencies." },
    { question: "How far ahead should I apply for a Red Oak right-of-way permit?", answer: "At least 10 business days before work. The City has 10 days to review the application." },
  ],
  nearbyCities: ["lancaster", "desoto", "cedar-hill", "waxahachie", "midlothian", "dallas"],
  heroImage: {
    src: "/images/locations/red-oak-tx-construction-equipment-rental.webp",
    alt: "Excavator beside a trench with a steel trench box along a two-lane road lined with cones in Red Oak, Texas",
  },
  guides: [utilityLocatesGuideLink, laneClosureGuideLink, trenchSafetyGuideLink],
};


const dustControlGuideLink: CityGuideLink = {
  slug: "construction-dust-control",
  reason: "Texas dust rules for sites over an acre, watering and sweeping, and OSHA silica controls.",
};

export const forestHill: CityEntry = {
  name: "Forest Hill",
  slug: "forest-hill",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Forest Hill is at Interstate 20/820 and State Highway 496, eight miles southeast of Fort Worth in south central Tarrant County.",
  metaDescription:
    "Construction equipment rentals in Forest Hill, TX: mini excavators, trenchers and skid steers for street excavations that the City can require to be bored, with grading permits and noise limits.",
  localIntro: [
    "Forest Hill is at the intersection of Interstate 20/820 and State Highway 496, eight miles southeast of Fort Worth in south central Tarrant County. It began as a residential suburb of Fort Worth by 1896, and the Handbook of Texas lists 13,955 residents in the 2020 Census.",
    "The City's excavation rules let it require crossings under streets, alleys and sidewalks to be bored instead of open cut.",
  ],
  useCaseContext: [
    "No one may occupy, obstruct or do work in, on, over or under a street, public right-of-way or other public property without a City permit. Public agencies and franchised utilities are exempt from the permit but still have to meet the notice, approval and warning device requirements.",
    "The City's right-of-way use permit application, granted under Ordinance 200120, asks for a route map that has been flagged or staked and reviewed by the Public Works Director, plus construction drawings that identify every bore by depth, length and location and show trenching activity. Underground utility lines have to be marked above ground before construction starts, and the contractor agrees to a pre-construction meeting when the director requires one.",
    "Separate permits cover grading. The grading, cement, asphalt and construction permit application asks for the cubic yards of fill and the erosion control plan, and it becomes invalid if work hasn't started within 180 days or stops for 180 days.",
  ],
  featuredEquipment: [
    { slug: "mini-excavator-rental", reason: "Digging bore pits and trenches along older residential streets." },
    { slug: "trencher-rental", reason: "Narrow service trenches where the City doesn't require boring." },
    { slug: "skid-steer-rental", reason: "Clearing spoil and backfilling trenches before street plates go down." },
    { slug: "concrete-equipment-rental", reason: "Saw-cutting pavement and replacing sidewalks and drive approaches to City specifications." },
    { slug: "compactor-rental", reason: "Compacting backfill in trenches and bore pits." },
    { slug: "generator-rental", reason: "Power for lights and tools on repairs finished inside the weekday noise window." },
  ],
  siteConsiderations: [
    {
      title: "Right-of-way permits",
      text: "Work in, on, over or under a street, public right-of-way or other public property needs a City permit first. The right-of-way use permit application asks for a reviewed route map and drawings showing which side of the street the installation uses, each bore's depth, length and location, and trenching activity.",
      sources: [sources.forestHillExcavationCode, sources.forestHillRowPermit, sources.tshaForestHill],
    },
    {
      title: "Boring instead of cutting",
      text: "The City manager or a designee may require work under the excavation division to be done by boring under streets, alleys, public highways or sidewalks. Plan bore pits and confirm with the City before planning an open cut.",
      sources: [sources.forestHillExcavationCode],
    },
    {
      title: "Traffic control and bonds",
      text: "Permits follow the Texas Manual on Uniform Traffic Control Devices, and work in a public street or right-of-way has to comply with that manual and the permit conditions. The City estimates the cost of restoring an excavated street and requires a bond, or a cash deposit, in that amount.",
      sources: [sources.forestHillExcavationCode],
    },
    {
      title: "Grading permits",
      text: "The grading, cement, asphalt and construction permit application records the cubic yards of fill and the erosion control plan. A permit becomes invalid if the work isn't started within 180 days, or is suspended or abandoned for 180 days.",
      sources: [sources.forestHillGradingPermit],
    },
    {
      title: "Construction noise",
      text: "Under the noise article adopted in 2025, construction noise in or next to a residential zone is prohibited before 7 a.m. or after 7 p.m. Monday through Friday, before 8 a.m. or after 7 p.m. on Saturday, and all day Sunday. Nonemergency after-hours construction within 500 feet of an occupied home is also prohibited between 7 p.m. and 7 a.m.",
      sources: [sources.forestHillNoiseCode],
    },
    {
      title: "Drainage and street specs",
      text: "Blocking, closing or filling a street gutter or public drainageway is unlawful. Streets, curbs, gutters, sidewalks and drive approaches are built to the NCTCOG public works specifications and the City's 1984 standard plans.",
      sources: [sources.forestHillExcavationCode],
    },
  ],
  faqs: [
    { question: "Can Forest Hill require me to bore under a street?", answer: "Yes. The City code says the city manager or a designee may require work under the excavation division to be performed by boring under streets, alleys, public highways or sidewalks." },
    { question: "What are construction hours in Forest Hill?", answer: "In or next to a residential zone, construction noise is prohibited before 7 a.m. or after 7 p.m. Monday through Friday and before 8 a.m. or after 7 p.m. on Saturday. It is prohibited on Sunday." },
    { question: "Do I need a bond for a street excavation in Forest Hill?", answer: "The code requires a bond, or a cash deposit, equal to the City's estimate of the cost of restoring the street or highway to be excavated." },
    { question: "How long is a Forest Hill grading permit good for?", answer: "It becomes invalid if the authorized work isn't started within 180 days, or is suspended or abandoned for 180 days." },
  ],
  nearbyCities: ["fort-worth", "arlington", "mansfield", "burleson", "dallas"],
  heroImage: {
    src: "/images/locations/forest-hill-tx-construction-equipment-rental.webp",
    alt: "Mini excavator digging a trench along the edge of an older residential street with a steel plate on the asphalt in Forest Hill, Texas",
  },
  guides: [boringGuideLink, utilityLocatesGuideLink, trenchSafetyGuideLink],
};

export const melissa: CityEntry = {
  name: "Melissa",
  slug: "melissa",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Melissa is on U.S. Highway 75 seven miles northeast of McKinney in north central Collin County.",
  metaDescription:
    "Construction equipment rentals in Melissa, TX: track loaders, compactors and mini excavators for new subdivision grading, where every site needs an erosion control plan.",
  localIntro: [
    "Melissa is on U.S. Highway 75 seven miles northeast of McKinney in north central Collin County. The Handbook of Texas credits the Blackland Prairie soils and the Elm Fork of the Trinity River with drawing settlers in the 1840s, and lists 13,901 residents in the 2020 Census.",
    "Melissa's design manual goes beyond the state stormwater permit on one point: it requires an erosion control plan for all sites, regardless of size.",
  ],
  useCaseContext: [
    "Under the design manual, even a project that disturbs less than an acre, which doesn't need a TCEQ notice of intent or construction site notice, still has to provide a City of Melissa construction site notice and an erosion control plan. The City Manager or a designee approves them two days before construction starts.",
    "Utility lines in the right-of-way go through a utility installation request to the City Engineer. The request commits the installer to best management practices that minimize erosion, revegetation under the City's special provisions, and traffic control that meets the Texas Manual on Uniform Traffic Control Devices, and the City is notified 48 hours before construction.",
    "The manual also sets expectations for finding existing utilities. Quality Levels C and D subsurface utility data are gathered for all projects, and Quality Levels A and B are required for all projects where borings will be taken or an open cut is needed to install utilities.",
  ],
  featuredEquipment: [
    { slug: "skid-steer-rental", reason: "Fine grading pads and spreading topsoil on new subdivision lots." },
    { slug: "compactor-rental", reason: "Compacting fill and utility trench backfill on Blackland clay." },
    { slug: "mini-excavator-rental", reason: "Digging trenches for silt fence toe-ins, inlets and utility services." },
    { slug: "trencher-rental", reason: "Burying silt fence fabric in the 6-inch trench the City's standard drawing shows." },
    { slug: "wheel-loader-rental", reason: "Moving and stockpiling soil across larger grading sites." },
    { slug: "excavator-rental", reason: "Drainage and utility work on subdivision infrastructure." },
  ],
  siteConsiderations: [
    {
      title: "Erosion control plan for every site",
      text: "An erosion control plan is required for all sites regardless of size. It has to protect disturbed areas from erosion and keep sediment out of storm drains and natural watercourses, and the minimum design storm for temporary controls is the 2-year, 24-hour event.",
      sources: [sources.melissaDesignManual, sources.tshaMelissa],
    },
    {
      title: "Small sites still notify the City",
      text: "Sites disturbing less than an acre don't need a TCEQ notice of intent or site notice, but they still need a City of Melissa construction site notice and erosion control plan, approved two days before work starts. Sites of 1 to 5 acres submit a copy of the construction site notice to Engineering at least two days before construction, and sites of 5 acres or more also submit the notice of intent.",
      sources: [sources.melissaDesignManual, sources.tceqConstructionStormwater],
    },
    {
      title: "Dust, stabilization and inspections",
      text: "Temporary controls must include ways to reduce dust, such as wetting haul roads or excavation areas before work. Disturbed areas left alone for more than 21 days are temporarily stabilized within 14 days, and controls are inspected at least every two weeks and within 24 hours after a storm of half an inch or more.",
      sources: [sources.melissaDesignManual],
    },
    {
      title: "Utility installation requests",
      text: "Placing or repairing a line in the City right-of-way starts with a utility installation request to the City Engineer, with drawings showing location, depth and existing utilities. The City is notified 48 hours before construction begins, and an approved request expires on the 91st calendar day if installation hasn't started.",
      sources: [sources.melissaUtilityRequest],
    },
    {
      title: "Finding existing utilities",
      text: "The design manual requires Quality Level C and D subsurface utility data for all projects. Quality Levels A and B are required in areas with congested utilities, where utility information is sparse, where a high-importance utility such as a gas line is crossed, or as the Director of Engineering requires, and for all projects where borings will be taken or an open cut is needed to install utilities.",
      sources: [sources.melissaDesignManual, sources.utilitiesCode251],
    },
    {
      title: "Sidewalks, driveways and culverts",
      text: "Building or repairing a sidewalk, driveway or drainage facility in City streets and alleys needs a permit, with plans approved first. The work follows the NCTCOG public works construction standards.",
      sources: [sources.melissaSidewalkPermit],
    },
  ],
  faqs: [
    { question: "Does a small lot in Melissa need an erosion control plan?", answer: "Yes. Melissa's design manual requires an erosion control plan for all sites regardless of size, and sites under an acre also need a City construction site notice approved two days before construction." },
    { question: "How does a utility company get approval to work in Melissa's right-of-way?", answer: "By submitting a utility installation request to the City Engineer with drawings. The City is notified 48 hours before construction, and approval expires on the 91st calendar day if work hasn't started." },
    { question: "What does Melissa require for locating existing utilities?", answer: "Quality Levels C and D subsurface utility data for all projects, and Quality Levels A and B for all projects where borings will be taken or an open cut is needed to install utilities." },
    { question: "How often are erosion controls inspected in Melissa?", answer: "At least every two weeks during construction and within 24 hours after a storm of half an inch or more, with damaged controls repaired within 24 hours of the inspection." },
  ],
  nearbyCities: ["mckinney", "anna", "allen", "prosper", "fairview", "dallas"],
  heroImage: {
    src: "/images/locations/melissa-tx-construction-equipment-rental.webp",
    alt: "Compact track loader grading dark clay soil on open prairie beside a new subdivision with a silt fence in Melissa, Texas",
  },
  guides: [erosionGuideLink, dustControlGuideLink, sitePrepGuide],
};

export const royseCity: CityEntry = {
  name: "Royse City",
  slug: "royse-city",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Royse City is on State Highway 66 five miles northeast of Rockwall in the northeastern corner of Rockwall County.",
  metaDescription:
    "Construction equipment rentals in Royse City, TX: sheepsfoot rollers, excavators and trenchers for fill, grading and utility work, with City water locates and weekday-only contractor hours.",
  localIntro: [
    "Royse City is on State Highway 66 five miles northeast of Rockwall, in the northeastern corner of Rockwall County. It was named for G. B. Royse, who platted the townsite in 1886, and the Handbook of Texas lists 13,508 residents in the 2020 Census.",
    "Two local rules shape equipment work here. The City isn't part of the 811 system for its own water and wastewater lines, and contractor work in the right-of-way runs on weekdays only.",
  ],
  useCaseContext: [
    "Public Works locates the City's water and wastewater lines. It asks for at least 72 hours' notice for locates, except emergencies, and the area has to be marked in white paint before locates are done. If excavation touches an underground water or wastewater line, even without visible damage, the contractor stops and contacts the City.",
    "The City's right-of-way permit application lists contractor hours of 7 a.m. to 6 p.m., Monday through Friday, and says no work is authorized on weekends or holidays.",
    "Fill is its own process. A grading permit is required before stockpiling or filling property in the City limits, fill is compacted with a sheepsfoot roller, and erosion protection stays around stored material until grass is established.",
  ],
  featuredEquipment: [
    { slug: "compactor-rental", reason: "Sheepsfoot compaction of fill, which the City's standards call for." },
    { slug: "excavator-rental", reason: "Placing and spreading fill on graded pads." },
    { slug: "skid-steer-rental", reason: "Cleaning parkways and spreading sod after utility trenches." },
    { slug: "mini-excavator-rental", reason: "Digging around located City water and wastewater lines." },
    { slug: "wheel-loader-rental", reason: "Moving fill and stockpiled material." },
    { slug: "trencher-rental", reason: "Utility runs in parkways and easements." },
  ],
  siteConsiderations: [
    {
      title: "City locates, not 811",
      text: "Royse City isn't affiliated with 811, so Public Works locates water and wastewater lines. Give at least 72 hours' notice except for emergencies, and mark the area in white paint first. Work isn't authorized on weekends or holidays.",
      sources: [sources.royseCityLocates, sources.tshaRoyseCity],
    },
    {
      title: "Right-of-way hours",
      text: "The right-of-way permit application lists contractor hours of 7 a.m. to 6 p.m., Monday through Friday, with no work authorized on weekends or holidays. The application also asks how the work will be installed: open trench, boring or another method.",
      sources: [sources.royseCityRowPermit],
    },
    {
      title: "Grading and fill permits",
      text: "A grading permit is required before stockpiling or filling property in the City limits. Fill placed for anything other than stockpiling needs a grading plan by a professional engineer, and a professional engineer certifies that the fill isn't in a stream or creek floodplain.",
      sources: [sources.royseCityMiscStandards],
    },
    {
      title: "Compaction of fill",
      text: "A sheepsfoot roller is used to compact all fill material. Permanent fill is compacted to 95 percent density with a sheepsfoot roller in 8- to 12-inch lifts, verified by a certified materials testing lab, and grass is established within 21 days.",
      sources: [sources.royseCityMiscStandards],
    },
    {
      title: "Street crossings and trench backfill",
      text: "Utility companies can't open cut concrete streets without City approval by permit; utilities crossing concrete streets are tunneled or bored. Asphalt streets may be open cut by permit, with concrete stabilized sand or cement backfill above the utility. Trench backfill in City rights-of-way is compacted to 95 percent Standard Proctor density, with no water jetting.",
      sources: [sources.royseCityMiscStandards],
    },
    {
      title: "Erosion control and slopes",
      text: "Erosion protection is installed around stockpiled material until grass is established, and silt fence may be required and inspected before fill is placed. Slopes are limited to 3:1, and retaining walls are installed where a lot slope is steeper than that.",
      sources: [sources.royseCityMiscStandards],
    },
  ],
  faqs: [
    { question: "Who locates water and sewer lines in Royse City?", answer: "City Public Works. Royse City isn't affiliated with 811, so it locates its own water and wastewater lines. Ask for locates at least 72 hours ahead and mark the area in white paint first." },
    { question: "Can contractors work weekends in Royse City's right-of-way?", answer: "No. The right-of-way permit lists contractor hours of 7 a.m. to 6 p.m., Monday through Friday, and says no work is authorized on weekends or holidays." },
    { question: "Do I need a permit to bring fill dirt onto a property in Royse City?", answer: "Yes. A grading permit is required before stockpiling or filling property within the City limits, and fill that isn't stockpiled needs a grading plan by a professional engineer." },
    { question: "Can a utility cross a concrete street with an open cut in Royse City?", answer: "Not without City approval by permit. Utilities crossing concrete streets are tunneled or bored, while asphalt streets may be open cut by permit." },
  ],
  nearbyCities: ["rockwall", "greenville", "wylie", "dallas"],
  heroImage: {
    src: "/images/locations/royse-city-tx-construction-equipment-rental.webp",
    alt: "Sheepsfoot roller compacting fill while an excavator places soil on a graded pad with silt fence in Royse City, Texas",
  },
  guides: [compactionGuideLink, utilityLocatesGuideLink, sitePrepGuide],
};

export const fairview: CityEntry = {
  name: "Fairview",
  slug: "fairview",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Fairview is on Farm Road 1378 and State Highway 5, three miles south of McKinney and six miles northeast of Plano in central Collin County.",
  metaDescription:
    "Construction equipment rentals in Fairview, TX: directional drills, mini excavators and trenchers for right-of-way work with registration, trenchless preference and bore depth rules.",
  localIntro: [
    "Fairview is on Farm Road 1378 and State Highway 5, three miles south of McKinney and six miles northeast of Plano in central Collin County. The Handbook of Texas lists 10,372 residents in the 2020 Census.",
    "Its right-of-way chapter is written around utility construction. It favors trenchless installation, lets the Town require deeper bores or open cuts near its mains, and sets bore marking rules for directional drilling.",
  ],
  useCaseContext: [
    "Owners of facilities in the right-of-way register with the Town before a construction permit is issued, and registration is renewed on or before September 30 each year. A permit that isn't acted on within 90 calendar days of issuance becomes invalid.",
    "The Town's policy is not to cut streets or sidewalks. When a cut is needed, except in an emergency, prior approval is required, and repairs follow the Town's standard specifications and details.",
    "Construction methods, dates and times are subject to the director's approval, and the application includes an erosion control plan when the director asks for one.",
  ],
  featuredEquipment: [
    { slug: "mini-excavator-rental", reason: "Digging bore pits and potholing to verify utility locations before boring." },
    { slug: "trencher-rental", reason: "Utility runs where trenchless installation isn't practical." },
    { slug: "skid-steer-rental", reason: "Backfilling bore pits daily and leveling trenches and backhoe lines." },
    { slug: "compactor-rental", reason: "Compacting backfill in bore pits and trenches before restoration." },
    { slug: "excavator-rental", reason: "Open cut installation where the Town requires it near its mains." },
    { slug: "generator-rental", reason: "Power for pumps that keep water or mud contained when an excavation is dewatered." },
  ],
  siteConsiderations: [
    {
      title: "Registration and permits",
      text: "Facility owners register with the Town, and registration comes before a construction permit. The application includes three sets of engineering plans with plan and profile, details of existing utilities, and drawings of bores and trenches with depth and elevation.",
      sources: [sources.fairviewRowCode, sources.tshaFairview],
    },
    {
      title: "Boring and trenchless work",
      text: "Right-of-way work uses trenchless technology whenever it's commercially economical and practical, unless field conditions justify a waiver. The Town can require directional boring to go deeper than existing water, sewer or storm sewer mains, can require open cut near those mains, and can require dry bores under roads where depth is less than 5 feet under pavement. A locator marks bore depth at least every other stem while a directional bore is in progress.",
      sources: [sources.fairviewRowCode],
    },
    {
      title: "Locates and potholing",
      text: "Anyone working in the right-of-way gets line locates from all affected utilities before excavating, and GIS or record plans don't satisfy that. When the department requires it, the owner verifies locations by potholing, hand digging or another approved method before excavating or boring. The department is notified two business days before construction is ready to proceed, with the one-call ticket number.",
      sources: [sources.fairviewRowCode, sources.utilitiesCode251],
    },
    {
      title: "Hours",
      text: "Nonemergency construction may not start before 7 a.m. on weekdays or continue after dark without Town permission. Saturday work may not start before 7 a.m. and must be approved by noon the Thursday before, and Sunday work needs special permission from the town manager. No construction on recognized Town holidays.",
      sources: [sources.fairviewRowCode],
    },
    {
      title: "Lane closures and notices",
      text: "Lane closures on major thoroughfares are limited to one lane between 9 a.m. and 3:30 p.m. unless approved, with arrow boards on arterials and collectors, and no work starts before the traffic control plan is approved. Projects longer than seven days post a 3-by-3-foot information sign 48 hours before work and notify adjacent occupants in writing.",
      sources: [sources.fairviewRowCode],
    },
    {
      title: "Erosion control and restoration",
      text: "Silt fence and warning devices are in place before work begins, excavations left overnight are fenced, and high erosion areas need wire-backed silt fence. Bore pits, potholes and trenches are backfilled daily, and restoration is finished within ten working days of completing trench backfill for a 300-foot length or one Town block.",
      sources: [sources.fairviewRowCode],
    },
  ],
  faqs: [
    { question: "Does Fairview allow street cuts for utilities?", answer: "The Town's policy is not to cut streets or sidewalks. When a cut is required, except in an emergency, prior approval from the department is needed." },
    { question: "What are right-of-way construction hours in Fairview?", answer: "Weekday work may not start before 7 a.m. or continue after dark without permission. Saturday work needs approval by noon the Thursday before, and Sunday work needs special permission from the town manager." },
    { question: "How deep can the Town require a bore under a Fairview road?", answer: "The Town can require directional boring deeper than existing water, sewer or storm sewer mains, and can require dry bores under roads where the depth is less than 5 feet under pavement." },
    { question: "How long does a Fairview right-of-way permit last if work doesn't start?", answer: "Except for network providers, a permit that isn't acted on within 90 calendar days of issuance becomes invalid, and the owner has to get another permit." },
  ],
  nearbyCities: ["mckinney", "allen", "plano", "melissa", "dallas"],
  heroImage: {
    src: "/images/locations/fairview-tx-construction-equipment-rental.webp",
    alt: "Directional drilling rig with bore rods on a grass parkway beside a bore pit on a tree-lined suburban street in Fairview, Texas",
  },
  guides: [boringGuideLink, utilityLocatesGuideLink, erosionGuideLink],
};

export const roanoke: CityEntry = {
  name: "Roanoke",
  slug: "roanoke",
  region: "the Dallas–Fort Worth area",
  shortDescription:
    "Roanoke is at U.S. Highway 377 and State Highway 114, two miles south of Grapevine Lake in south central Denton County.",
  metaDescription:
    "Construction equipment rentals in Roanoke, TX: track loaders, rollers and skid steers for street and site work, with pavement protection rules for tracked equipment and weekday working hours.",
  localIntro: [
    "Roanoke is at the intersection of U.S. Highway 377 and State Highway 114, two miles south of Grapevine Lake and seventeen miles southwest of Denton in south central Denton County. The Handbook of Texas lists 9,665 residents in the 2020 Census.",
    "Its construction requirements pay close attention to pavement. No tracked equipment may be used on City streets, and machines that have to cross pavement need timbers, tires or mounded earth under them.",
  ],
  useCaseContext: [
    "Public works construction in Roanoke follows the City's construction standards and NCTCOG standards, and the City's standards take precedence where the two conflict. Plans for a project that interrupts traffic on an existing roadway include a detailed traffic control plan under the Texas Manual on Uniform Traffic Control Devices.",
    "Before construction starts, the project needs approved permits and a pre-construction conference, requested in writing at least five working days ahead. The assigned construction inspector is notified two working days before work begins, and the City gets video of adjacent streets and other infrastructure.",
    "On site, the contractor keeps copies of approved permits, approved drawings and the stormwater pollution prevention plan, plus the pre-construction conference form with a 24-hour contact.",
  ],
  featuredEquipment: [
    { slug: "skid-steer-rental", reason: "Wheeled loaders for work on or beside existing pavement." },
    { slug: "mini-excavator-rental", reason: "Utility and drainage trenches on development sites." },
    { slug: "compactor-rental", reason: "Compacting base and trench backfill on new streets." },
    { slug: "wheel-loader-rental", reason: "Moving base and soil without tracked machines on pavement." },
    { slug: "concrete-equipment-rental", reason: "Concrete placement, which is scheduled to finish within standard daylight hours." },
    { slug: "excavator-rental", reason: "Grading and drainage work on development sites." },
  ],
  siteConsiderations: [
    {
      title: "Tracked equipment on streets",
      text: "No tracked equipment is used on the streets of Roanoke, and vehicles with steel lugs or plates aren't operated on them. Where such machinery must be used, or loaded and unloaded from carriers, the contractor uses timbers, tires or mounded earth to protect the paving and curbs.",
      sources: [sources.roanokeConstructionRequirements, sources.tshaRoanoke],
    },
    {
      title: "Working hours",
      text: "Standard daylight hours are 7 a.m. to 7 p.m. Monday through Friday and 9 a.m. to 5 p.m. Saturday. No construction equipment or machinery is operated outside those hours within 1,000 feet of a residence, and Sunday or holiday work needs written consent from the Public Works Director.",
      sources: [sources.roanokeConstructionRequirements],
    },
    {
      title: "Before construction",
      text: "All permits are approved and a pre-construction conference is held before work starts. The written request for the conference goes to Public Works at least five working days ahead, and the construction inspector is notified two working days before construction begins.",
      sources: [sources.roanokeConstructionRequirements],
    },
    {
      title: "Stormwater and site records",
      text: "The notice of intent required for stormwater pollution control is filed and a copy goes to the Public Works Director. The contractor keeps the stormwater pollution prevention plan, approved permits and drawings on the project site.",
      sources: [sources.roanokeConstructionRequirements, sources.tceqConstructionStormwater],
    },
    {
      title: "Traffic control",
      text: "Where a project interrupts traffic on an existing roadway, a detailed traffic control plan under the Texas Manual on Uniform Traffic Control Devices is included in the construction plans. Contractors working in the City right-of-way follow the latest edition of that manual, and the City can stop work that requires lane closures.",
      sources: [sources.roanokeGeneralStandards, sources.roanokeConstructionRequirements],
    },
    {
      title: "Final acceptance",
      text: "Before final inspection, sidewalks, sodding and seeding are complete and damaged pavement, striping and lane buttons are replaced. Final inspection is requested in writing five days ahead.",
      sources: [sources.roanokeConstructionRequirements],
    },
  ],
  faqs: [
    { question: "Can I drive a tracked machine on Roanoke streets?", answer: "No. The City's construction requirements say no tracked equipment is used on City streets. Where tracked machinery must be used or unloaded, timbers, tires or mounded earth protect the paving and curbs." },
    { question: "What are construction hours in Roanoke?", answer: "Standard daylight hours are 7 a.m. to 7 p.m. Monday through Friday and 9 a.m. to 5 p.m. Saturday. Equipment isn't operated outside those hours within 1,000 feet of a residence." },
    { question: "How far ahead is a pre-construction conference requested in Roanoke?", answer: "At least five working days before the requested meeting date, in a written request to the Public Works Department." },
    { question: "Can construction happen on Sundays in Roanoke?", answer: "Not without written consent from the Director of Public Works, except for work to care for equipment, protect completed work or correct unsafe conditions." },
  ],
  nearbyCities: ["grapevine", "southlake", "fort-worth", "dallas"],
  heroImage: {
    src: "/images/locations/roanoke-tx-construction-equipment-rental.webp",
    alt: "Compact track loader spreading crushed base on a new street beside stacked timber mats at golden hour in Roanoke, Texas",
  },
  guides: [sitePrepGuide, laneClosureGuideLink, haulingGuideLink],
};
