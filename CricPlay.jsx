import React, { useState, useEffect, useRef, useMemo } from "react";
import { createPortal } from "react-dom";
import {
  Settings as SettingsIcon, Volume2, VolumeX, ChevronUp, ChevronDown, Crown, Trophy,
  RotateCcw, Check, X, Shield, Swords, Target, Play, Home as HomeIcon, Info, Languages,
  ArrowLeft, Zap, Circle, Award, ListOrdered, BarChart3, CloudRain, AudioLines, Menu, Flag, LogOut
} from "lucide-react";

/* ============================================================================
   IPL HEROES — strategy-based IPL cricket simulator (single-file React artifact)
   Squad/ratings reflect roughly the recent IPL season and are easy to edit.
============================================================================ */

const P = (name, role, bat, bowl, ov) => ({ name, role, bat, bowl, ov: !!ov });

const TEAMS = [
  { id: "mi", short: "MI", name: "Mumbai Indians", primary: "#0A4E9B", squad: [
    P("Rohit Sharma","BAT",88,18), P("Suryakumar Yadav","BAT",90,20), P("Tilak Varma","BAT",84,35),
    P("Danish Malewar","BAT",66,28), P("Quinton de Kock","WK",84,3,true), P("Ryan Rickelton","WK",80,3,true),
    P("Robin Minz","WK",65,3), P("Hardik Pandya","AR",81,78), P("Will Jacks","AR",78,62,true),
    P("Mitchell Santner","AR",60,80,true), P("Shardul Thakur","AR",50,75), P("Corbin Bosch","AR",54,74,true),
    P("Sherfane Rutherford","AR",76,50,true), P("Mayank Rawat","AR",62,54), P("Naman Dhir","AR",70,58),
    P("Atharva Ankolekar","AR",55,66), P("Raj Angad Bawa","AR",60,64), P("Jasprit Bumrah","BOWL",22,96),
    P("Trent Boult","BOWL",18,88,true), P("Deepak Chahar","BOWL",32,78), P("Ashwani Kumar","BOWL",18,70),
    P("Mohammed Salahuddin Izhar","BOWL",18,64), P("Raghu Sharma","BOWL",16,68), P("Mayank Markande","BOWL",18,75),
    P("Allah Mohammad Ghazanfar","BOWL",16,78,true),
  ]},
  { id: "csk", short: "CSK", name: "Chennai Super Kings", primary: "#E8B800", squad: [
    P("Ruturaj Gaikwad","BAT",86,20), P("Sarfaraz Khan","BAT",76,28), P("Dewald Brevis","BAT",80,35,true),
    P("MS Dhoni","WK",74,5), P("Sanju Samson","WK",86,3), P("Urvil Patel","WK",70,3),
    P("Kartik Sharma","WK",64,3), P("Shivam Dube","AR",78,55), P("Matthew Short","AR",76,62,true),
    P("Aman Hakim Khan","AR",62,62), P("Dian Forrester","AR",64,70,true), P("Anshul Kamboj","AR",48,73),
    P("Macneil Hadley Noronha","AR",58,56), P("Zak Foulkes","AR",54,72,true), P("Prashant Veer","AR",60,70),
    P("Akeal Hosein","BOWL",48,82,true), P("Shreyas Gopal","BOWL",32,74), P("Rahul Chahar","BOWL",20,78),
    P("Noor Ahmad","BOWL",18,83,true), P("Matt Henry","BOWL",18,84,true), P("Akash Madhwal","BOWL",18,74),
    P("Spencer Johnson","BOWL",14,78,true), P("Mukesh Choudhary","BOWL",20,70), P("Khaleel Ahmed","BOWL",20,77),
    P("Gurjapneet Singh","BOWL",16,68),
  ]},
  { id: "rcb", short: "RCB", name: "Royal Challengers Bengaluru", primary: "#D81B2C", squad: [
    P("Rajat Patidar","BAT",82,18), P("Virat Kohli","BAT",92,12), P("Devdutt Padikkal","BAT",78,20),
    P("Vihaan Malhotra","BAT",62,25), P("Phil Salt","WK",84,3,true), P("Jitesh Sharma","WK",76,3),
    P("Jordan Cox","WK",74,3,true), P("Krunal Pandya","AR",68,76), P("Tim David","AR",80,35,true),
    P("Satvik Deswal","AR",58,62), P("Jacob Bethell","AR",72,65,true), P("Kanishk Chouhan","AR",58,56),
    P("Romario Shepherd","AR",64,70,true), P("Swapnil Singh","AR",58,68), P("Venkatesh Iyer","AR",76,54),
    P("Mangesh Yadav","AR",54,64), P("Josh Hazlewood","BOWL",14,88,true), P("Bhuvneshwar Kumar","BOWL",24,82),
    P("Rasikh Salam","BOWL",18,72), P("Yash Dayal","BOWL",16,75), P("Nuwan Thushara","BOWL",12,76,true),
    P("Jacob Duffy","BOWL",16,76,true), P("Abhinandan Singh","BOWL",16,68), P("Suyash Sharma","BOWL",15,74),
    P("Vicky Ostwal","BOWL",16,68),
  ]},
  { id: "kkr", short: "KKR", name: "Kolkata Knight Riders", primary: "#4B2982", squad: [
    P("Ajinkya Rahane","BAT",77,20), P("Rinku Singh","BAT",84,24), P("Manish Pandey","BAT",74,20),
    P("Rahul Tripathi","BAT",76,18), P("Angkrish Raghuvanshi","WK",74,24), P("Finn Allen","WK",80,5,true),
    P("Tim Seifert","WK",76,12,true), P("Tejasvi Singh Dahiya","WK",62,3), P("Luvnith Sisodia","WK",62,20),
    P("Sunil Narine","AR",74,86,true), P("Anukul Roy","AR",56,72), P("Ramandeep Singh","AR",66,60),
    P("Rovman Powell","AR",78,45,true), P("Cameron Green","AR",82,76,true), P("Rachin Ravindra","AR",80,68,true),
    P("Sarthak Ranjan","AR",58,55), P("Daksh Kamra","AR",56,55), P("Vaibhav Arora","BOWL",16,74),
    P("Umran Malik","BOWL",14,78), P("Blessing Muzarabani","BOWL",14,78,true), P("Navdeep Saini","BOWL",16,74),
    P("Kartik Tyagi","BOWL",14,72), P("Saurabh Dubey","BOWL",14,68), P("Varun Chakravarthy","BOWL",15,86),
    P("Prashant Solanki","BOWL",14,70),
  ]},
  { id: "dc", short: "DC", name: "Delhi Capitals", primary: "#1C4FA0", squad: [
    P("David Miller","BAT",80,20,true), P("Karun Nair","BAT",74,16), P("Nitish Rana","BAT",76,35),
    P("Pathum Nissanka","BAT",78,10,true), P("Prithvi Shaw","BAT",75,18), P("Sameer Rizvi","BAT",72,32),
    P("Sahil Parakh","BAT",62,38), P("KL Rahul","WK",86,3), P("Tristan Stubbs","WK",80,3,true),
    P("Abishek Porel","WK",72,3), P("Axar Patel","AR",74,82), P("Ajay Mandal","AR",54,68),
    P("Auqib Nabi","AR",56,70), P("Ashutosh Sharma","AR",74,48), P("Tripurana Vijay","AR",56,58),
    P("Madhav Tiwari","AR",54,66), P("Rehan Ahmed","AR",58,76,true), P("Mitchell Starc","BOWL",20,89,true),
    P("T Natarajan","BOWL",14,77), P("Dushmantha Chameera","BOWL",14,77,true), P("Mukesh Kumar","BOWL",15,75),
    P("Kyle Jamieson","BOWL",24,78,true), P("Lungi Ngidi","BOWL",16,78,true), P("Kuldeep Yadav","BOWL",16,86),
    P("Vipraj Nigam","BOWL",45,70),
  ]},
  { id: "pbks", short: "PBKS", name: "Punjab Kings", primary: "#C8132E", squad: [
    P("Shreyas Iyer","BAT",86,25), P("Pyla Avinash","BAT",62,42), P("Nehal Wadhera","BAT",74,25),
    P("Priyansh Arya","BAT",72,26), P("Harnoor Singh","BAT",66,20), P("Musheer Khan","BAT",68,58),
    P("Vishnu Vinod","WK",68,3), P("Prabhsimran Singh","WK",76,3), P("Marcus Stoinis","AR",76,66,true),
    P("Shashank Singh","AR",74,56), P("Azmatullah Omarzai","AR",72,76,true), P("Marco Jansen","AR",56,82,true),
    P("Mitchell Owen","AR",72,58,true), P("Suryansh Shedge","AR",64,58), P("Cooper Connolly","AR",70,68,true),
    P("Lockie Ferguson","BOWL",12,82,true), P("Ben Dwarshuis","BOWL",18,76,true), P("Vijaykumar Vyshak","BOWL",16,72),
    P("Yash Thakur","BOWL",16,72), P("Xavier Bartlett","BOWL",16,76,true), P("Arshdeep Singh","BOWL",20,84),
    P("Yuzvendra Chahal","BOWL",14,84), P("Praveen Dubey","BOWL",16,70), P("Harpreet Brar","BOWL",52,72),
    P("Vishal Nishad","BOWL",14,66),
  ]},
  { id: "rr", short: "RR", name: "Rajasthan Royals", primary: "#E0218A", squad: [
    P("Yashasvi Jaiswal","BAT",88,28), P("Shimron Hetmyer","BAT",80,20,true), P("Shubham Dubey","BAT",68,20),
    P("Vaibhav Sooryavanshi","BAT",76,42), P("Yash Punja","BAT",62,50), P("Dhruv Jurel","WK",76,30),
    P("Ravi Inder Singh","WK",66,30), P("Lhuan-dre Pretorius","WK",72,3,true), P("Riyan Parag","AR",80,62),
    P("Ravindra Jadeja","AR",76,86), P("Yudhvir Singh","AR",52,68), P("Dasun Shanaka","AR",72,64,true),
    P("Donovan Ferreira","AR",72,40,true), P("Adam Milne","BOWL",14,78,true), P("Sandeep Sharma","BOWL",14,76),
    P("Jofra Archer","BOWL",18,86,true), P("Tushar Deshpande","BOWL",16,73), P("Nandre Burger","BOWL",14,77,true),
    P("Kuldeep Sen","BOWL",16,72), P("Sushant Mishra","BOWL",14,68), P("Brijesh Sharma","BOWL",14,66),
    P("Kwena Maphaka","BOWL",14,74,true), P("Ravi Bishnoi","BOWL",16,82), P("Vignesh Puthur","BOWL",16,70),
  ]},
  { id: "srh", short: "SRH", name: "Sunrisers Hyderabad", primary: "#F26A1B", squad: [
    P("Travis Head","BAT",88,20,true), P("Aniket Verma","BAT",68,45), P("Smaran Ravichandran","BAT",66,35),
    P("Heinrich Klaasen","WK",86,20,true), P("Ishan Kishan","WK",82,28), P("Salil Arora","WK",62,3),
    P("Abhishek Sharma","AR",84,62), P("Nitish Kumar Reddy","AR",76,66), P("Shivam Mavi","AR",44,74),
    P("RS Ambrish","AR",56,58), P("Shivang Kumar","AR",54,70), P("Harsh Dubey","AR",58,72),
    P("Liam Livingstone","AR",78,64,true), P("Kamindu Mendis","AR",72,70,true), P("Pat Cummins","BOWL",45,88,true),
    P("Dilshan Madushanka","BOWL",16,78,true), P("Gerald Coetzee","BOWL",18,78,true), P("Harshal Patel","BOWL",24,78),
    P("Jaydev Unadkat","BOWL",20,70), P("Eshan Malinga","BOWL",14,76,true), P("Praful Hinge","BOWL",14,68),
    P("Onkar Tarmale","BOWL",14,66), P("Sakib Hussain","BOWL",14,70), P("Zeeshan Ansari","BOWL",16,72),
    P("Amit Kumar","BOWL",14,66),
  ]},
  { id: "gt", short: "GT", name: "Gujarat Titans", primary: "#1B2A4A", squad: [
    P("Shubman Gill","BAT",88,20), P("Sai Sudharsan","BAT",84,25), P("Rahul Tewatia","BAT",68,62),
    P("Shahrukh Khan","BAT",72,35), P("Jos Buttler","WK",86,3,true), P("Tom Banton","WK",76,20,true),
    P("Anuj Rawat","WK",68,3), P("Kumar Kushagra","WK",66,3), P("Jayant Yadav","AR",50,72),
    P("Jason Holder","AR",68,78,true), P("Glenn Phillips","AR",78,55,true), P("Rashid Khan","AR",58,90,true),
    P("Washington Sundar","AR",64,76), P("Manav Suthar","AR",50,70), P("Nishant Sindhu","AR",60,66),
    P("Ishant Sharma","BOWL",16,74), P("Mohammed Siraj","BOWL",16,84), P("Kagiso Rabada","BOWL",14,86,true),
    P("Luke Wood","BOWL",14,74,true), P("Prasidh Krishna","BOWL",15,78), P("Prithvi Raj Yarra","BOWL",14,68),
    P("Gurnoor Brar","BOWL",14,68), P("Ashok Sharma","BOWL",14,66), P("Sai Kishore","BOWL",20,76),
  ]},
  { id: "lsg", short: "LSG", name: "Lucknow Super Giants", primary: "#0A5DA8", squad: [
    P("Aiden Markram","BAT",80,55,true), P("Himmat Singh","BAT",68,25), P("Akshat Raghuwanshi","BAT",62,25),
    P("Josh Inglis","WK",78,3,true), P("Nicholas Pooran","WK",86,3,true), P("Rishabh Pant","WK",86,3),
    P("Matthew Breetzke","WK",74,20,true), P("Mukul Choudhary","WK",60,3), P("Mitchell Marsh","AR",78,66,true),
    P("Shahbaz Ahmed","AR",62,72), P("Wanindu Hasaranga","AR",58,84,true), P("Arjun Tendulkar","AR",48,66),
    P("Ayush Badoni","AR",72,40), P("Abdul Samad","AR",70,42), P("Arshin Kulkarni","AR",62,60),
    P("Mohammed Shami","BOWL",18,84), P("Anrich Nortje","BOWL",14,82,true), P("Avesh Khan","BOWL",18,76),
    P("Mohsin Khan","BOWL",16,74), P("Prince Yadav","BOWL",14,68), P("Akash Singh","BOWL",15,68),
    P("Mayank Yadav","BOWL",12,82), P("Naman Tiwari","BOWL",14,66), P("Manimaran Siddharth","BOWL",16,72),
    P("Digvesh Rathi","BOWL",14,70),
  ]},
];

const teamById = (id) => TEAMS.find((t) => t.id === id);
const REVIEWS = 2;
const OVERSEAS_CAP = 4;
const AUCTION_BID_STEP = 0.1;
const AUCTION_HIGH_BID_MARK = 10;
const AUCTION_HIGH_BID_STEP = 0.2;
const AUCTION_FINAL_COUNTDOWN_SECONDS = 5;
const AUCTION_RULES = {
  mega: { name: "Mega Auction", purse: 120, maxRetain: 6, maxSquad: 25, maxOverseas: 8, minSquad: 18, slabs: [18, 14, 11, 18, 14, 4], rtmBase: 6 },
  mini: { name: "Mini Auction", purse: 120, maxRetain: 25, maxSquad: 25, maxOverseas: 8, minSquad: 18 },
};
const AUCTION_FINAL_MIN_SQUAD = 22;
const AUCTION_FINAL_PURSE_LIMIT = 5;
const AUCTION_FINAL_PURSE_TARGET = 4.6;
const A = (name, role, base, guide, ov, capped = true) => ({ name, role, base, guide, ov: !!ov, capped });
const IPL_2026_AUCTION_POOL = [
  A("Virat Kohli", "BAT", 2, 24, false), A("Jasprit Bumrah", "BOWL", 2, 23, false),
  A("Rashid Khan", "AR", 2, 22, true), A("Rishabh Pant", "WK", 2, 21, false),
  A("Nicholas Pooran", "WK", 2, 20, true), A("Suryakumar Yadav", "BAT", 2, 20, false),
  A("Travis Head", "BAT", 2, 19, true), A("Hardik Pandya", "AR", 2, 18.5, false),
  A("Jos Buttler", "WK", 2, 18, true), A("KL Rahul", "WK", 2, 18, false),
  A("Pat Cummins", "BOWL", 2, 17.5, true), A("Shreyas Iyer", "BAT", 2, 17, false),
  A("Mitchell Starc", "BOWL", 2, 16.5, true), A("Rohit Sharma", "BAT", 2, 16, false),
  A("Jofra Archer", "BOWL", 2, 14, true), A("Mohammed Siraj", "BOWL", 2, 12, false),
  A("Cameron Green", "AR", 2, 25.2, true), A("Matheesha Pathirana", "BOWL", 2, 18, true),
  A("Kartik Sharma", "WK", 0.3, 14.2, false, false), A("Prashant Veer", "AR", 0.3, 14.2, false, false),
  A("Liam Livingstone", "AR", 2, 13, true), A("Mustafizur Rahman", "BOWL", 2, 9.2, true),
  A("Josh Inglis", "WK", 2, 8.6, true), A("Auqib Dar", "AR", 0.3, 8.4, false, false),
  A("Ravi Bishnoi", "BOWL", 2, 7.2, false), A("Jason Holder", "AR", 2, 7, true),
  A("Venkatesh Iyer", "AR", 2, 7, false), A("Rahul Chahar", "BOWL", 1, 5.2, false),
  A("Mangesh Yadav", "AR", 0.3, 5.2, false, false), A("Ben Dwarshuis", "BOWL", 1, 4.4, true),
  A("Pathum Nissanka", "BAT", 0.75, 4, true), A("Cooper Connolly", "AR", 2, 3, true),
  A("Jack Edwards", "AR", 0.5, 3, true, false), A("Tejasvi Singh", "WK", 0.3, 3, false, false),
  A("Mukul Choudhary", "WK", 0.3, 2.6, false, false), A("Adam Milne", "BOWL", 2, 2.4, true),
  A("Akshat Raghuwanshi", "BAT", 0.3, 2.2, false, false), A("Matt Henry", "BOWL", 2, 2, true),
  A("Akeal Hosein", "BOWL", 2, 2, true), A("Kyle Jamieson", "BOWL", 2, 2, true),
  A("Lungisani Ngidi", "BOWL", 2, 2, true), A("Ben Duckett", "BAT", 2, 2, true),
  A("David Miller", "BAT", 2, 2, true), A("Tom Banton", "WK", 2, 2, true),
  A("Rachin Ravindra", "AR", 2, 2, true), A("Finn Allen", "WK", 2, 2, true),
  A("Anrich Nortje", "BOWL", 2, 2, true), A("Wanindu Hasaranga", "AR", 2, 2, true),
  A("Jacob Duffy", "BOWL", 2, 2, true), A("Matthew Short", "AR", 1.5, 1.5, true),
  A("Tim Seifert", "WK", 1.5, 1.5, true), A("Salil Arora", "WK", 0.3, 1.5, false, false),
  A("Quinton De Kock", "WK", 1, 1, true), A("Akash Deep", "BOWL", 1, 1, false),
  A("Naman Tiwari", "BOWL", 0.3, 1, false, false), A("Ravi Singh", "WK", 0.3, 0.95, false, false),
  A("Ashok Sharma", "BOWL", 0.3, 0.9, false, false), A("Sushant Mishra", "BOWL", 0.3, 0.9, false, false),
  A("Zak Foulkes", "AR", 0.75, 0.75, true), A("Sarfaraz Khan", "BAT", 0.75, 0.75, false),
  A("Prithvi Shaw", "BAT", 0.75, 0.75, false), A("Luke Wood", "BOWL", 0.75, 0.75, true),
  A("Rahul Tripathi", "BAT", 0.75, 0.75, false), A("Jordan Cox", "WK", 0.75, 0.75, true),
  A("Shivam Mavi", "AR", 0.75, 0.75, false), A("Kuldeep Sen", "BOWL", 0.75, 0.75, false),
  A("Aman Khan", "AR", 0.3, 0.4, false, false), A("Sahil Parakh", "BAT", 0.3, 0.3, false, false),
  A("Prithviraj Yarra", "BOWL", 0.3, 0.3, false, false), A("Daksh Kamra", "AR", 0.3, 0.3, false, false),
  A("Sarthak Ranjan", "AR", 0.3, 0.3, false, false), A("Kartik Tyagi", "BOWL", 0.3, 0.3, false),
  A("Mayank Rawat", "AR", 0.3, 0.3, false, false), A("Atharva Ankolekar", "AR", 0.3, 0.3, false, false),
  A("Mohammad Izhar", "BOWL", 0.3, 0.3, false, false), A("Danish Malewar", "BAT", 0.3, 0.3, false, false),
  A("Vishal Nishad", "BOWL", 0.3, 0.3, false, false), A("Pravin Dubey", "BOWL", 0.3, 0.3, false, false),
  A("Aman Rao Perala", "BOWL", 0.3, 0.3, false, false), A("Vignesh Puthur", "BOWL", 0.3, 0.3, false, false),
  A("Yash Raj Punja", "BAT", 0.3, 0.3, false, false), A("Kanishk Chouhan", "AR", 0.3, 0.3, false, false),
  A("Vihaan Malhotra", "BAT", 0.3, 0.3, false, false), A("Vicky Ostwal", "BOWL", 0.3, 0.3, false, false),
  A("Satvik Deswal", "AR", 0.3, 0.3, false, false), A("Krains Fuletra", "AR", 0.3, 0.3, false, false),
  A("Praful Hinge", "BOWL", 0.3, 0.3, false, false), A("Amit Kumar", "BOWL", 0.3, 0.3, false, false),
  A("Onkar Tarmale", "BOWL", 0.3, 0.3, false, false), A("Sakib Hussain", "BOWL", 0.3, 0.3, false, false),
  A("Shivang Kumar", "AR", 0.3, 0.3, false, false),
  A("Ruturaj Gaikwad", "BAT", 2, 17.5, false), A("Shubman Gill", "BAT", 2, 17.2, false),
  A("Yashasvi Jaiswal", "BAT", 2, 16.8, false), A("Sanju Samson", "WK", 2, 15.5, false),
  A("Ishan Kishan", "WK", 2, 15, false), A("Ravindra Jadeja", "AR", 2, 14.8, false),
  A("Axar Patel", "AR", 2, 14.5, false), A("Andre Russell", "AR", 2, 14.2, true),
  A("Sunil Narine", "AR", 2, 14, true), A("Glenn Maxwell", "AR", 2, 13.8, true),
  A("Sam Curran", "AR", 2, 13.5, true), A("Marcus Stoinis", "AR", 2, 13, true),
  A("Kagiso Rabada", "BOWL", 2, 12.8, true), A("Yuzvendra Chahal", "BOWL", 2, 12.4, false),
  A("Varun Chakravarthy", "BOWL", 2, 12.2, false), A("Kuldeep Yadav", "BOWL", 2, 12, false),
  A("Bhuvneshwar Kumar", "BOWL", 2, 11.5, false), A("Arshdeep Singh", "BOWL", 2, 11.2, false),
  A("T Natarajan", "BOWL", 2, 10.8, false), A("Mohit Sharma", "BOWL", 1.5, 8.4, false),
  A("Devon Conway", "BAT", 2, 9.5, true), A("Faf du Plessis", "BAT", 2, 9.2, true),
  A("Kane Williamson", "BAT", 2, 8.8, true), A("Steve Smith", "BAT", 2, 8, true),
  A("Daryl Mitchell", "AR", 2, 8.6, true), A("Moeen Ali", "AR", 2, 7.8, true),
  A("Mitchell Marsh", "AR", 2, 9.8, true), A("Marco Jansen", "AR", 2, 8.2, true),
  A("Shakib Al Hasan", "AR", 2, 7.5, true), A("Dasun Shanaka", "AR", 1.5, 4.8, true),
  A("Sikandar Raza", "AR", 1.5, 5.5, true), A("Mujeeb Ur Rahman", "BOWL", 2, 6.8, true),
  A("Adil Rashid", "BOWL", 2, 5.8, true), A("Tabraiz Shamsi", "BOWL", 1.5, 4.6, true),
  A("Naveen-ul-Haq", "BOWL", 2, 6.2, true), A("Fazalhaq Farooqi", "BOWL", 2, 5.4, true),
  A("Reece Topley", "BOWL", 2, 5.2, true), A("Jason Behrendorff", "BOWL", 1.5, 4.5, true),
  A("Rilee Rossouw", "BAT", 2, 5.5, true), A("Aiden Markram", "BAT", 2, 7.6, true),
  A("Rahmanullah Gurbaz", "WK", 2, 6.6, true), A("Jonny Bairstow", "WK", 2, 7.8, true),
  A("Heinrich Klaasen", "WK", 2, 16.2, true), A("Quinton de Kock", "WK", 2, 9, true),
  A("Donovan Ferreira", "WK", 1, 3.8, true), A("Kusal Mendis", "WK", 1.5, 4.2, true),
  A("Litton Das", "WK", 1, 3.6, true), A("Michael Bracewell", "AR", 1.5, 4.4, true),
  A("Jimmy Neesham", "AR", 1.5, 3.8, true), A("Odean Smith", "AR", 1, 3.2, true),
  A("Dwaine Pretorius", "AR", 1, 3.4, true), A("Daniel Sams", "AR", 1.5, 4.1, true),
  A("Chris Jordan", "BOWL", 2, 4.6, true), A("Tymal Mills", "BOWL", 1.5, 3.5, true),
  A("Lockie Ferguson", "BOWL", 2, 6.5, true), A("Jhye Richardson", "BOWL", 1.5, 4.2, true),
  A("Riley Meredith", "BOWL", 1, 3.4, true), A("Sean Abbott", "AR", 1.5, 4, true),
  A("Nathan Ellis", "BOWL", 2, 6.4, true), A("Tanveer Sangha", "BOWL", 0.75, 3.2, true, false),
  A("Noor Ahmad", "BOWL", 2, 7.5, true), A("Maheesh Theekshana", "BOWL", 2, 7.2, true),
  A("Rovman Powell", "BAT", 1.5, 6.2, true), A("Shimron Hetmyer", "BAT", 2, 8.4, true),
  A("Sherfane Rutherford", "AR", 1.5, 5.8, true), A("Romario Shepherd", "AR", 1.5, 5.5, true),
  A("Johnson Charles", "WK", 0.75, 3.2, true), A("Brandon King", "BAT", 1, 4.4, true),
  A("Kyle Mayers", "AR", 1.5, 5.2, true), A("Obed McCoy", "BOWL", 1, 3.4, true),
  A("Rinku Singh", "BAT", 2, 10.5, false), A("Tilak Varma", "BAT", 2, 10.2, false),
  A("Rajat Patidar", "BAT", 2, 8.4, false), A("Nitish Rana", "BAT", 1.5, 6.8, false),
  A("Abhishek Sharma", "AR", 2, 12.5, false), A("Shivam Dube", "AR", 2, 9.8, false),
  A("Krunal Pandya", "AR", 2, 7.5, false), A("Washington Sundar", "AR", 2, 7.2, false),
  A("Deepak Hooda", "AR", 1.5, 4.4, false), A("Shahbaz Ahmed", "AR", 1.5, 5.4, false),
  A("Riyan Parag", "AR", 2, 9.5, false), A("Ayush Badoni", "BAT", 1, 5.8, false),
  A("Dhruv Jurel", "WK", 1, 6.8, false), A("Jitesh Sharma", "WK", 1.5, 7, false),
  A("Anuj Rawat", "WK", 0.75, 3.8, false), A("Prabhsimran Singh", "WK", 1, 5.2, false),
  A("Abishek Porel", "WK", 0.75, 4.4, false), A("N Jagadeesan", "WK", 0.5, 2.8, false),
  A("KS Bharat", "WK", 0.75, 3, false), A("Vishnu Vinod", "WK", 0.5, 2.4, false),
  A("Mayank Agarwal", "BAT", 1, 4.6, false), A("Karun Nair", "BAT", 0.75, 3.8, false),
  A("Manish Pandey", "BAT", 0.75, 3.4, false), A("Ajinkya Rahane", "BAT", 1, 5.5, false),
  A("Devdutt Padikkal", "BAT", 2, 6.4, false), A("Sai Sudharsan", "BAT", 2, 9, false),
  A("Rahul Tripathi", "BAT", 1.5, 5.4, false), A("Shahrukh Khan", "AR", 1, 5.6, false),
  A("Ashutosh Sharma", "BAT", 0.75, 5.2, false), A("Sameer Rizvi", "BAT", 0.75, 4.2, false),
  A("Ramandeep Singh", "AR", 0.75, 4.8, false), A("Naman Dhir", "AR", 0.5, 4, false),
  A("Harpreet Brar", "BOWL", 0.75, 4.5, false), A("Mayank Markande", "BOWL", 0.75, 4.4, false),
  A("Suyash Sharma", "BOWL", 0.5, 4.2, false), A("R Sai Kishore", "BOWL", 0.75, 5.6, false),
  A("Shreyas Gopal", "BOWL", 0.5, 3.5, false), A("Murugan Ashwin", "BOWL", 0.5, 2.8, false),
];

/* ---------------------------- helpers ----------------------------------- */
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const canBowl = (p) => p.role === "BOWL" || p.role === "AR" || p.bowl >= 55;
const overseasCount = (players = []) => players.filter((p) => p?.ov).length;
const impact = (p) => Math.max(p.bat, p.bowl);
const playerKey = (name) => String(name || "").toLowerCase().replace(/[^a-z0-9]/g, "");
const knownPlayerByName = (name) => {
  const key = playerKey(name);
  for (const team of TEAMS) {
    const found = team.squad.find((p) => playerKey(p.name) === key);
    if (found) return found;
  }
  return null;
};
const playableAuctionPlayer = (p) => {
  const known = knownPlayerByName(p.name);
  if (known) return { ...known, price: p.price };
  const value = p.guide ?? p.price ?? p.base ?? 1;
  const rating = clamp(Math.round(58 + Math.sqrt(value) * 8), 60, 88);
  const role = p.role || "BAT";
  const ov = !!p.ov;
  if (role === "WK") return { name: p.name, role, bat: rating, bowl: 3, ov, price: p.price };
  if (role === "AR") return { name: p.name, role, bat: clamp(rating - 2, 58, 86), bowl: clamp(rating - 4, 55, 84), ov, price: p.price };
  if (role === "BOWL") return { name: p.name, role, bat: clamp(12 + Math.round(value * 2), 12, 46), bowl: rating, ov, price: p.price };
  return { name: p.name, role: "BAT", bat: rating, bowl: 18, ov, price: p.price };
};
const buildAuctionTournamentSquads = (auctionTeams) => {
  const squads = {};
  const auctionOwned = new Set(Object.values(auctionTeams || {}).flatMap((t) => [...(t.retained || []), ...(t.bought || [])].map((p) => playerKey(p.name))));
  TEAMS.forEach((team) => {
    const auctionTeam = auctionTeams?.[team.id];
    const roster = auctionTeam ? [...(auctionTeam.retained || []), ...(auctionTeam.bought || [])] : team.squad;
    const used = new Set();
    const squad = [];
    roster.forEach((p) => {
      const key = playerKey(p.name);
      if (used.has(key)) return;
      used.add(key);
      squad.push(playableAuctionPlayer(p));
    });
    for (const p of [...team.squad].sort((a, b) => impact(b) - impact(a))) {
      if (squad.length >= AUCTION_FINAL_MIN_SQUAD) break;
      const key = playerKey(p.name);
      if (used.has(key)) continue;
      if (auctionOwned.has(key)) continue;
      used.add(key);
      squad.push({ ...p, supplemental: true });
    }
    for (const p of [...IPL_2026_AUCTION_POOL].sort((a, b) => a.base - b.base || (b.guide || 0) - (a.guide || 0))) {
      if (squad.length >= AUCTION_FINAL_MIN_SQUAD) break;
      const key = playerKey(p.name);
      if (used.has(key) || auctionOwned.has(key)) continue;
      used.add(key);
      squad.push({ ...playableAuctionPlayer(p), supplemental: true });
    }
    squads[team.id] = squad.slice(0, AUCTION_RULES.mega.maxSquad);
  });
  return squads;
};
const money = (v) => `${Number.isInteger(v) ? v : v.toFixed(2).replace(/\.?0+$/, "")} cr`;
const megaRetentionCost = (count) => AUCTION_RULES.mega.slabs.slice(0, count).reduce((s, v) => s + v, 0);
const miniPlayerPrice = (p) => {
  const rating = impact(p);
  let price = rating >= 90 ? 13 : rating >= 86 ? 10 : rating >= 82 ? 8 : rating >= 78 ? 6 : rating >= 74 ? 4.25 : rating >= 70 ? 2.75 : rating >= 66 ? 1.5 : 0.75;
  if (p.role === "AR") price += 0.5;
  if (p.ov) price += rating >= 78 ? 0.75 : 0.35;
  return Math.min(18, Math.round(price * 4) / 4);
};
const SPIN_NAMES = new Set(["Ravi Bishnoi", "Rahul Chahar", "Akeal Hosein", "Wanindu Hasaranga", "Vignesh Puthur", "Vicky Ostwal", "Pravin Dubey"]);
const auctionSkill = (p) => p.role === "BOWL" ? (SPIN_NAMES.has(p.name) ? "spinner" : "fastbowler") : p.role === "WK" ? "wicketkeeper" : p.role === "AR" ? "allrounder" : "batsman";
const auctionSetTitle = (key) => ({
  marquee1: "Marquee 1", marquee2: "Marquee 2", batsman1: "Batsman 1", wicketkeeper1: "Wicketkeeper 1",
  allrounder1: "Allrounder 1", spinner1: "Spinner 1", fastbowler1: "Fast Bowler 1",
  uncappedbatsman1: "Uncapped Batsman 1", uncappedwicketkeeper1: "Uncapped Wicketkeeper 1",
  uncappedallrounder1: "Uncapped Allrounder 1", uncappedspinner1: "Uncapped Spinner 1", uncappedfastbowler1: "Uncapped Fast Bowler 1",
}[key] || key);
function makeAuctionSets(pool) {
  const top = [...pool].sort((a, b) => b.guide - a.guide);
  const used = new Set();
  const take = (arr, n) => arr.filter((p) => !used.has(p.name)).slice(0, n).map((p) => (used.add(p.name), p));
  const sets = [
    { key: "marquee1", players: take(top, 6) },
    { key: "marquee2", players: take(top, 6) },
  ];
  const order = ["batsman", "wicketkeeper", "allrounder", "spinner", "fastbowler"];
  order.forEach((skill) => sets.push({ key: `${skill}1`, players: take(top.filter((p) => p.capped && auctionSkill(p) === skill), 8) }));
  order.forEach((skill) => sets.push({ key: `uncapped${skill}1`, players: take(top.filter((p) => !p.capped && auctionSkill(p) === skill), 8) }));
  const leftovers = top.filter((p) => !used.has(p.name));
  if (leftovers.length) sets.push({ key: "accelerated1", players: leftovers });
  return sets.filter((s) => s.players.length).map((s) => ({ ...s, label: auctionSetTitle(s.key) }));
}
const retainedPlayerPrice = (type, p, idx) => type === "mega" ? AUCTION_RULES.mega.slabs[idx] || 0 : miniPlayerPrice(p);
function buildAuctionTeams(userMeta, retainedPlayers, type = "mega", opts = {}) {
  const rules = AUCTION_RULES[type] || AUCTION_RULES.mega;
  const userRetained = new Set(retainedPlayers.map((p) => p.name));
  const teams = {};
  TEAMS.forEach((t, i) => {
    let retained = t.id === userMeta.id
      ? retainedPlayers
      : opts.otherTeamsNoRetentions
        ? []
      : type === "mega"
        ? [...t.squad].sort((a, b) => impact(b) - impact(a)).slice(0, 3 + (i % 4))
        : [...t.squad].sort((a, b) => impact(b) - impact(a)).slice(0, rules.minSquad + (i % 4));
    if (type === "mini") {
      while (retained.length && retained.reduce((s, p, idx) => s + retainedPlayerPrice(type, p, idx), 0) > rules.purse) {
        retained = retained.slice(0, -1);
      }
    }
    const retainedCost = retained.reduce((s, p, idx) => s + retainedPlayerPrice(type, p, idx), 0);
    teams[t.id] = {
      id: t.id,
      retained: retained.map((p, idx) => ({ name: p.name, role: p.role, ov: p.ov, price: retainedPlayerPrice(type, p, idx), retained: true })),
      bought: [],
      retainedCost,
      auctionSpent: 0,
      rtm: type === "mega" ? Math.max(0, AUCTION_RULES.mega.rtmBase - retained.length) : 0,
      purse: Math.max(0, Math.round((rules.purse - retainedCost) * 10) / 10),
    };
  });
  teams[userMeta.id].retained = retainedPlayers.map((p, idx) => ({ name: p.name, role: p.role, ov: p.ov, price: retainedPlayerPrice(type, p, idx), retained: true }));
  teams[userMeta.id].retainedCost = teams[userMeta.id].retained.reduce((s, p) => s + p.price, 0);
  teams[userMeta.id].rtm = type === "mega" ? Math.max(0, AUCTION_RULES.mega.rtmBase - userRetained.size) : 0;
  teams[userMeta.id].purse = Math.max(0, Math.round((rules.purse - teams[userMeta.id].retainedCost) * 10) / 10);
  return teams;
}
const previousTeamIdFor = (p) => {
  const name = p?.name?.toLowerCase();
  return TEAMS.find((t) => t.squad.some((x) => x.name.toLowerCase() === name))?.id || null;
};
const totalOvers = (maxBalls = 120) => Math.max(1, Math.floor(maxBalls / 6));
const powerplayBalls = (maxBalls = 120) => Math.max(6, Math.floor(totalOvers(maxBalls) * 0.3) * 6);
const bowlerLimitPlan = (maxBalls = 120) => {
  const overs = totalOvers(maxBalls);
  const baseOvers = Math.floor(overs / 5);
  const extraSlots = overs % 5;
  return {
    overs,
    baseOvers,
    extraSlots,
    baseBalls: baseOvers * 6,
    extraBalls: (baseOvers + 1) * 6,
  };
};
const maxBowlerBalls = (maxBalls = 120) => {
  const plan = bowlerLimitPlan(maxBalls);
  return Math.max(6, plan.extraSlots ? plan.extraBalls : plan.baseBalls);
};
const bowlerMaxBallsFor = (name, bowlers = {}, maxBalls = 120) => {
  const plan = bowlerLimitPlan(maxBalls);
  if (plan.baseOvers === 0) return 6;
  if (plan.extraSlots === 0) return plan.baseBalls;
  const used = bowlers[name]?.balls || 0;
  if (used > plan.baseBalls) return plan.extraBalls;
  const extraUsed = Object.values(bowlers).filter((b) => (b?.balls || 0) > plan.baseBalls).length;
  return extraUsed < plan.extraSlots ? plan.extraBalls : plan.baseBalls;
};
const bowlerLimitText = (maxBalls = 120) => {
  const plan = bowlerLimitPlan(maxBalls);
  if (plan.baseOvers === 0) return `${plan.extraSlots || 1} bowler 1 ov`;
  if (plan.extraSlots === 0) return `5 bowlers ${plan.baseOvers} ov`;
  const extraLabel = `${plan.extraSlots} bowler${plan.extraSlots === 1 ? "" : "s"} ${plan.baseOvers + 1} ov`;
  const baseCount = 5 - plan.extraSlots;
  return `${extraLabel}, ${baseCount} bowler${baseCount === 1 ? "" : "s"} ${plan.baseOvers} ov`;
};
const phaseOf = (balls, maxBalls = 120) => {
  const deathBalls = Math.max(6, Math.floor(totalOvers(maxBalls) * 0.25) * 6);
  return balls < powerplayBalls(maxBalls) ? "powerplay" : balls >= maxBalls - deathBalls ? "death" : "middle";
};
const fieldCapFor = (balls, maxBalls = 120) => phaseOf(balls, maxBalls) === "powerplay" ? 2 : 5;
const oversStr = (balls) => Math.floor(balls / 6) + "." + (balls % 6);
const matchConditionsText = (maxBalls = 120) => `${totalOvers(maxBalls)} overs · PP ${oversStr(powerplayBalls(maxBalls))} ov · ${bowlerLimitText(maxBalls)}`;
const reqRate = (m) => { const maxBalls = m.maxBalls || 120; const bl = maxBalls - m.balls; const need = (m.target ?? 0) - m.runs; return bl > 0 ? need / (bl / 6) : 99; };
const auctionBid = (v) => Math.round(v * 10) / 10;
const auctionBidStepFor = (amount = 0) => amount >= AUCTION_HIGH_BID_MARK ? AUCTION_HIGH_BID_STEP : AUCTION_BID_STEP;
const nextAuctionBid = (amount = 0) => auctionBid(amount + auctionBidStepFor(amount));
const previousAuctionBid = (amount = 0) => auctionBid(Math.max(0, amount - (amount > AUCTION_HIGH_BID_MARK ? AUCTION_HIGH_BID_STEP : AUCTION_BID_STEP)));
const auctionValueCeiling = (p) => Math.max(p?.guide || 0, p?.base || 0, impact(knownPlayerByName(p?.name) || { bat: 0, bowl: 0 }) >= 82 ? 10.1 : 0);
const auctionHash01 = (name = "") => {
  const key = playerKey(name);
  const hash = [...key].reduce((s, ch) => (s * 33 + ch.charCodeAt(0)) % 1000, 17);
  return hash / 999;
};
const auctionPremiumFloor = (p) => {
  if (!p) return 0;
  const known = knownPlayerByName(p.name);
  const guide = Math.max(p.guide || 0, p.price || 0);
  const playerImpact = impact(known || { bat: 0, bowl: 0 });
  if (guide < 10 && playerImpact < 82) return 0;
  const variance = auctionHash01(p.name);
  const skillBoost = playerImpact >= 90 ? 2.2 : playerImpact >= 86 ? 1.4 : playerImpact >= 82 ? 0.8 : 0;
  const guideTarget = guide >= 18
    ? guide * (0.78 + variance * 0.13)
    : guide >= 14
      ? guide * (0.82 + variance * 0.15)
      : guide >= 10
        ? guide * (0.88 + variance * 0.16)
        : 10.2 + skillBoost + variance * 1.6;
  const maxTarget = guide >= 10 ? Math.max(10.2, guide * 1.04) : 12.8 + skillBoost;
  return auctionBid(clamp(Math.max(10.2, guideTarget), 10.2, maxTarget));
};
const auctionPremiumFinalPrice = (p, amount, purse = Infinity, seed = "") => {
  const floor = auctionPremiumFloor(p);
  if (!floor) return auctionSalePrice(p, amount);
  const guide = auctionValueCeiling(p);
  const variance = auctionHash01(`${p.name}-${seed}`);
  const headroom = Math.max(0.4, Math.min(guide >= 18 ? 2.8 : guide >= 14 ? 2.1 : 1.5, Math.max(0.5, guide * 1.04 - floor)));
  return auctionSalePrice(p, Math.min(purse, auctionBid(Math.max(amount || 0, floor + 0.1 + variance * headroom))));
};
const auctionPriceFloor = (p) => auctionBid(p?.base || 0);
const auctionSalePrice = (p, amount) => auctionBid(Math.max(amount || 0, auctionPriceFloor(p), auctionPremiumFloor(p)));
const auctionAiBidDelay = () => 1000 + Math.floor(Math.random() * 1000);
const auctionPassBidDelay = () => 60 + Math.floor(Math.random() * 60);
const pressure = (target, runs, balls, maxBalls = 120) => {
  if (target == null) return 0;
  const bl = maxBalls - balls; const need = target - runs;
  const rrr = bl > 0 ? need / (bl / 6) : 99;
  const crr = balls > 0 ? runs / (balls / 6) : 0;
  return clamp((rrr - crr) / 6, -0.5, 0.5);
};
const sigmoid = (x) => 1 / (1 + Math.exp(-x));
function liveWinProbability(m) {
  if (!m || !m._userId) return 50;
  const maxBalls = m.maxBalls || 120;
  const maxWkts = m.maxWkts || 10;
  const ballsLeft = Math.max(0, maxBalls - m.balls);
  const wicketsLeft = Math.max(0, maxWkts - m.wkts);
  const userBatting = m.battingTeamMeta.id === m._userId;
  const parScore = m.superOver ? 10 : 170;
  const parRpb = m.superOver ? 1.55 : 1.38;

  if (m.target != null) {
    const need = Math.max(0, m.target - m.runs);
    if (need <= 0) return userBatting ? 99 : 1;
    if (ballsLeft <= 0 || wicketsLeft <= 0) return userBatting ? 1 : 99;
    const reqRpb = need / ballsLeft;
    const wicketHealth = (wicketsLeft - maxWkts * 0.4) / Math.max(1, maxWkts * 0.6);
    const chaseProb = sigmoid((parRpb - reqRpb) * 3.2 + wicketHealth * 0.85);
    return Math.round(clamp(userBatting ? chaseProb * 100 : (1 - chaseProb) * 100, 1, 99));
  }

  const currentRpb = m.balls > 0 ? m.runs / m.balls : parRpb;
  const blendedRpb = m.balls >= 12 ? currentRpb : currentRpb * 0.35 + parRpb * 0.65;
  const wicketDrag = 1 - (m.wkts / maxWkts) * 0.35;
  const projected = m.runs + ballsLeft * blendedRpb * wicketDrag;
  const scoreScale = m.superOver ? 8 : 35;
  const battingFirstProb = sigmoid((projected - parScore) / scoreScale - (m.wkts / maxWkts) * 0.8);
  return Math.round(clamp(userBatting ? battingFirstProb * 100 : (1 - battingFirstProb) * 100, 1, 99));
}
function dlsResource(ballsLeft, wktsLost) {
  const time = 1 - Math.exp(-Math.max(0, ballsLeft) / 38);
  const wicketFactor = clamp(1 - wktsLost * 0.075, 0.18, 1);
  return time * wicketFactor;
}
function dlsTarget(firstRuns, maxBalls, baseMaxBalls = 120) {
  const full = dlsResource(baseMaxBalls, 0);
  const available = dlsResource(maxBalls, 0);
  return Math.max(1, Math.floor(firstRuns * (available / full)) + 1);
}
function dlsParScore(m) {
  if (!m || m.target == null || !m.dlsBaseRuns || !m.dlsApplied) return null;
  const full = dlsResource(m.dlsBaseMaxBalls || 120, 0);
  const start = dlsResource(m.maxBalls || 120, 0);
  const remaining = dlsResource(Math.max(0, (m.maxBalls || 120) - m.balls), m.wkts);
  return Math.max(0, Math.floor(m.dlsBaseRuns * ((start - remaining) / full)));
}

function orderXI(xi) {
  const key = (p) => (p.role === "BOWL" ? p.bat - 100 : p.bat + (p.role === "WK" ? 1 : 0));
  return [...xi].sort((a, b) => key(b) - key(a));
}

function autoPickXI(squad) {
  const pool = [...squad];
  const chosen = [];
  const take = (pl) => { if (!pl) return; chosen.push(pl); const i = pool.indexOf(pl); if (i >= 0) pool.splice(i, 1); };
  take(pool.filter((p) => p.role === "WK").sort((a, b) => b.bat - a.bat)[0]);
  const bowlers = pool.filter(canBowl).sort((a, b) => b.bowl - a.bowl);
  for (const b of bowlers) { if (chosen.filter(canBowl).length >= 5) break; take(b); }
  const rest = pool.sort((a, b) => b.bat - a.bat);
  for (const r of rest) { if (chosen.length >= 11) break; take(r); }
  let xi = chosen.slice(0, 11);
  let guard = 0;
  while (xi.filter((p) => p.ov).length > OVERSEAS_CAP && guard++ < 12) {
    const ov = xi.filter((p) => p.ov).sort((a, b) => impact(a) - impact(b))[0];
    const dom = squad.filter((p) => !p.ov && !xi.includes(p)).sort((a, b) => impact(b) - impact(a))[0];
    if (!dom || !ov) break;
    xi = xi.filter((p) => p !== ov); xi.push(dom);
  }
  if (!xi.some((p) => p.role === "WK")) {
    const wk = squad.find((p) => p.role === "WK");
    if (wk && !xi.includes(wk)) { xi.pop(); xi.push(wk); }
  }
  return orderXI(xi);
}

function autoPickSubs(squad, xi) {
  const xiNames = new Set((xi || []).map((p) => p.name));
  const xiOverseas = overseasCount(xi);
  return [...squad]
    .filter((p) => !xiNames.has(p.name))
    .sort((a, b) => {
      const aAllowed = !(a.ov && xiOverseas >= OVERSEAS_CAP);
      const bAllowed = !(b.ov && xiOverseas >= OVERSEAS_CAP);
      return Number(bAllowed) - Number(aAllowed) || impact(b) - impact(a);
    })
    .slice(0, 5);
}

const teamSubsFor = (m, teamId) => m?.subsByTeam?.[teamId] || (teamId === m?._userId ? (m.userSubs || []) : []);
const teamImpactUsed = (m, teamId) => !!(m?.impactUsedByTeam?.[teamId] || (teamId === m?._userId && m?.impactUsed));
const captainNameFor = (m, teamId) => m?.captainsByTeam?.[teamId] || null;
const isCaptainFor = (m, teamId, name) => !!name && captainNameFor(m, teamId) === name;
const impactEntriesFor = (m) => {
  if (!m) return [];
  const fromMap = m.impactsByTeam
    ? Object.entries(m.impactsByTeam).filter(([, value]) => value?.in && value?.out)
    : [];
  if (fromMap.length) return fromMap;
  return m.impact ? [[m._userId, m.impact]] : [];
};

/* ---------------------------- engine ------------------------------------ */
const BASE = {
  safe_safe: { 0: 38, 1: 44, 2: 15, 3: 0, 4: 0, 6: 0, OUT: 3 },
  safe_agg:  { 0: 40, 1: 32, 2: 11, 3: 0, 4: 3, 6: 0, OUT: 14 },
  agg_safe:  { 0: 32, 1: 0,  2: 0,  3: 4, 4: 22, 6: 14, OUT: 28 },
  agg_agg:   { 0: 24, 1: 0,  2: 0,  3: 4, 4: 28, 6: 20, OUT: 24 },
};
const OUTKEYS = ["0", "1", "2", "3", "4", "6", "OUT"];
const DIFFICULTY_WIN_CHANCE = { easy: 0.8, normal: 0.6, hard: 0.3 };

function capSafeWicket(out, batIntent, bowlPlan) {
  if ((batIntent === "safe" || bowlPlan === "safe") && out.OUT > 0.04) {
    const excess = out.OUT - 0.04;
    const nonOutSum = OUTKEYS.filter((k) => k !== "OUT").reduce((s, k) => s + out[k], 0);
    out.OUT = 0.04;
    if (nonOutSum > 0) {
      for (const k of OUTKEYS) {
        if (k !== "OUT") out[k] += excess * (out[k] / nonOutSum);
      }
    } else {
      out[0] = 0.96;
    }
  }
  return out;
}

function normalizeProbs(out) {
  let sum = OUTKEYS.reduce((s, k) => s + Math.max(0, out[k] || 0), 0);
  if (sum <= 0) return { 0: 1, 1: 0, 2: 0, 3: 0, 4: 0, 6: 0, OUT: 0 };
  const norm = {};
  for (const k of OUTKEYS) norm[k] = Math.max(0, out[k] || 0) / sum;
  return norm;
}

function applyDifficulty(out, userBatting, difficulty, batIntent, bowlPlan) {
  const target = DIFFICULTY_WIN_CHANCE[difficulty] ?? DIFFICULTY_WIN_CHANCE.normal;
  const edge = (target - 0.5) * 2; // easy +0.6, normal +0.2, hard -0.4
  if (Math.abs(edge) < 0.001) return capSafeWicket(out, batIntent, bowlPlan);

  const tuned = { ...out };
  const userAdv = userBatting ? edge : -edge;
  const runBoost = 1 + 0.45 * userAdv;
  const wicketBoost = 1 - 0.75 * userAdv;
  const boundaryBoost = 1 + 0.65 * userAdv;

  tuned.OUT *= clamp(wicketBoost, 0.25, 2.2);
  tuned[0] *= clamp(1 - 0.25 * userAdv, 0.55, 1.6);
  tuned[1] *= clamp(runBoost, 0.55, 1.6);
  tuned[2] *= clamp(runBoost, 0.55, 1.6);
  tuned[3] *= clamp(runBoost, 0.55, 1.6);
  tuned[4] *= clamp(boundaryBoost, 0.4, 1.9);
  tuned[6] *= clamp(boundaryBoost, 0.4, 2.1);
  return capSafeWicket(normalizeProbs(tuned), batIntent, bowlPlan);
}

function probabilities(batIntent, bowlPlan, batSkill, bowlSkill, phase, fieldOut, press) {
  const b = BASE[batIntent + "_" + bowlPlan];
  const d = { 0: b[0], 1: b[1], 2: b[2], 3: b[3], 4: b[4], 6: b[6], OUT: b.OUT };
  const edge = clamp((batSkill - bowlSkill) / 100, -1, 1);
  d.OUT *= 1 - 0.6 * edge;
  d[4] *= 1 + 0.5 * edge;
  d[6] *= 1 + 0.5 * edge;
  if (phase === "powerplay") { d[4] *= 1.15; d[6] *= 1.15; d[0] *= 0.9; }
  else if (phase === "middle") { d[4] *= 0.9; d[6] *= 0.9; d[1] *= 1.1; d[2] *= 1.1; }
  else { d[4] *= 1.2; d[6] *= 1.2; d.OUT *= 1.15; }
  const neutral = phase === "powerplay" ? 1 : 3;
  const extra = fieldOut - neutral;
  d[4] *= 1 - 0.05 * extra; d[6] *= 1 - 0.05 * extra;
  d[1] *= 1 + 0.04 * extra; d[2] *= 1 + 0.04 * extra;
  if (press) d.OUT *= 1 + 0.3 * press;
  let sum = 0;
  for (const k of OUTKEYS) { if (d[k] < 0.3 && d[k] > 0) d[k] = 0.3; if (d[k] < 0) d[k] = 0; sum += d[k]; }
  const out = {};
  for (const k of OUTKEYS) out[k] = sum > 0 ? d[k] / sum : 0;
  return capSafeWicket(out, batIntent, bowlPlan);
}

function sampleOutcome(probs) {
  let r = Math.random(), acc = 0;
  for (const k of OUTKEYS) { acc += probs[k] || 0; if (r <= acc) return k; }
  return "0";
}

const DISMISSALS = [
  ["Bowled", 22], ["Caught", 38], ["Caught & Bowled", 6], ["LBW", 16],
  ["Caught behind", 10], ["Stumped", 4], ["Run out", 3], ["Hit wicket", 1],
];
function pickDismissal(bowlingXI, bowlerName) {
  const total = DISMISSALS.reduce((s, d) => s + d[1], 0);
  let r = Math.random() * total, type = "Caught";
  for (const d of DISMISSALS) { r -= d[1]; if (r <= 0) { type = d[0]; break; } }
  let fielder = null;
  if (type === "Caught") { const fs = bowlingXI.filter((p) => p.name !== bowlerName); fielder = fs[Math.floor(Math.random() * fs.length)]?.name; }
  if (type === "Caught behind" || type === "Stumped") { const wk = bowlingXI.find((p) => p.role === "WK"); fielder = wk ? wk.name : null; }
  return { type, reviewable: type === "LBW" || type === "Caught behind", trueOut: Math.random() < 0.75, fielder };
}
function pickNotOutAppeal(bowlingXI) {
  const type = Math.random() < 0.65 ? "LBW" : "Caught behind";
  const wk = bowlingXI.find((p) => p.role === "WK");
  return { type, reviewable: true, trueOut: Math.random() < 0.22, fielder: type === "Caught behind" && wk ? wk.name : null };
}
function dismissalText(dis, bowler) {
  switch (dis.type) {
    case "Bowled": return "b " + bowler;
    case "LBW": return "lbw b " + bowler;
    case "Caught": return "c " + (dis.fielder || "fielder") + " b " + bowler;
    case "Caught & Bowled": return "c & b " + bowler;
    case "Caught behind": return "c †" + (dis.fielder || "wk") + " b " + bowler;
    case "Stumped": return "st †" + (dis.fielder || "wk") + " b " + bowler;
    case "Run out": return "run out";
    case "Hit wicket": return "hit wicket b " + bowler;
    default: return "out";
  }
}

/* ------------------------- AI decision policies ------------------------- */
function decideBatIntent(o) {
  let agg;
  if (o.phase === "powerplay") agg = o.wktsInHand >= 7 ? 0.55 : 0.32;
  else if (o.phase === "middle") agg = 0.3;
  else agg = 0.7;
  if (o.chasing) { if (o.rrr > o.crr + 2) agg += 0.25; if (o.rrr > o.crr + 5) agg += 0.15; if (o.wktsInHand <= 4) agg -= 0.18; }
  if (o.strikerBalls < 4) agg -= 0.18;
  if (o.strikerSR > 160 && o.strikerBalls > 10) agg += 0.1;
  return Math.random() < clamp(agg, 0.05, 0.93) ? "agg" : "safe";
}
function decideBowlPlan(o) {
  let agg;
  if (o.phase === "powerplay") agg = 0.5;
  else if (o.phase === "middle") agg = 0.35;
  else agg = 0.55;
  if (o.defending) { if (o.reqRR > 12) agg += 0.2; if (o.reqRR < 7) agg -= 0.15; }
  if (o.strikerSR > 150 && o.strikerBalls > 10) agg += 0.15;
  return Math.random() < clamp(agg, 0.1, 0.85) ? "agg" : "safe";
}
function pickBowlerFrom(xi, bowlers, lastName, phase, maxBalls = 120) {
  const canStillBowl = (p) => (bowlers[p.name]?.balls || 0) < bowlerMaxBallsFor(p.name, bowlers, maxBalls);
  let opts = xi.filter(canBowl).filter((p) => canStillBowl(p) && p.name !== lastName);
  if (opts.length === 0) opts = xi.filter(canBowl).filter(canStillBowl);
  if (opts.length === 0) opts = xi.filter(canBowl);
  if (phase === "death" || phase === "powerplay") {
    opts = [...opts].sort((a, b) => b.bowl - a.bowl);
    const top = opts.slice(0, Math.min(3, opts.length));
    return top[Math.floor(Math.random() * top.length)];
  }
  const totalW = opts.reduce((s, p) => s + p.bowl, 0);
  let r = Math.random() * totalW;
  for (const p of opts) { r -= p.bowl; if (r <= 0) return p; }
  return opts[0];
}

/* --------------------------- headless sim ------------------------------- */
function simInnings(batXI, bowlXI, target, opts = {}) {
  const maxBalls = opts.maxBalls || 120;
  const maxWkts = opts.maxWkts || 10;
  const order = batXI;
  let runs = 0, wkts = 0, balls = 0, si = 0, ni = 1, next = 2;
  const faced = { 0: 0, 1: 0 };
  const bowlers = {};
  let last = null;
  let bowler = pickBowlerFrom(bowlXI, bowlers, last, "powerplay", maxBalls);
  while (balls < maxBalls && wkts < maxWkts) {
    const phase = phaseOf(balls, maxBalls);
    const striker = order[si];
    const sFaced = faced[si] || 0;
    const sr = sFaced > 0 ? ((striker.r0 || 0) / sFaced) * 100 : 0;
    const chasing = target != null;
    const rrr = chasing ? (maxBalls - balls > 0 ? (target - runs) / ((maxBalls - balls) / 6) : 99) : 0;
    const crr = balls > 0 ? runs / (balls / 6) : 0;
    const batIntent = decideBatIntent({ phase, wktsInHand: 10 - wkts, strikerBalls: sFaced, strikerSR: sr, chasing, rrr, crr });
    const bowlPlan = decideBowlPlan({ phase, defending: chasing, reqRR: rrr, strikerSR: sr, strikerBalls: sFaced });
    const probs = probabilities(batIntent, bowlPlan, striker.bat, bowler.bowl, phase, fieldCapFor(balls, maxBalls), pressure(target, runs, balls, maxBalls));
    const out = sampleOutcome(probs);
    balls++; faced[si] = (faced[si] || 0) + 1;
    if (out === "OUT") { wkts++; if (wkts < maxWkts && next < order.length) { si = next; faced[si] = 0; next++; } }
    else { const r = parseInt(out, 10); runs += r; striker.r0 = (striker.r0 || 0) + r; if (r === 1 || r === 3) { const t = si; si = ni; ni = t; } }
    if (balls % 6 === 0) {
      bowlers[bowler.name] = { balls: (bowlers[bowler.name]?.balls || 0) + 6 };
      if (balls < maxBalls && wkts < maxWkts) { const t = si; si = ni; ni = t; last = bowler.name; bowler = pickBowlerFrom(bowlXI, bowlers, last, phaseOf(balls, maxBalls), maxBalls); }
    }
    if (target != null && runs >= target) break;
  }
  order.forEach((p) => delete p.r0);
  return { runs, wkts, balls, oversUsed: wkts >= maxWkts ? maxBalls / 6 : balls / 6 };
}
function simMatch(aXI, bXI) {
  const i1 = simInnings(aXI.map((p) => ({ ...p })), bXI.map((p) => ({ ...p })), null);
  const i2 = simInnings(bXI.map((p) => ({ ...p })), aXI.map((p) => ({ ...p })), i1.runs + 1);
  let winner = "tie";
  if (i2.runs > i1.runs) winner = "b"; else if (i1.runs > i2.runs) winner = "a";
  const superOvers = [];
  let guard = 0;
  while (winner === "tie" && guard++ < 5) {
    const so1 = simInnings(aXI.map((p) => ({ ...p })), bXI.map((p) => ({ ...p })), null, { maxBalls: 6, maxWkts: 2 });
    const so2 = simInnings(bXI.map((p) => ({ ...p })), aXI.map((p) => ({ ...p })), so1.runs + 1, { maxBalls: 6, maxWkts: 2 });
    superOvers.push({ a: so1, b: so2 });
    if (so2.runs > so1.runs) winner = "b"; else if (so1.runs > so2.runs) winner = "a";
  }
  if (winner === "tie") winner = Math.random() < 0.5 ? "a" : "b";
  return { i1, i2, winner, superOvers };
}

/* --------------------------- tournament --------------------------------- */
function roundRobinRounds(ids) {
  const arr = [...ids];
  if (arr.length % 2) arr.push("BYE");
  const n = arr.length, rounds = [];
  for (let r = 0; r < n - 1; r++) {
    const pairs = [];
    for (let i = 0; i < n / 2; i++) { const a = arr[i], b = arr[n - 1 - i]; if (a !== "BYE" && b !== "BYE") pairs.push([a, b]); }
    rounds.push(pairs);
    arr.splice(1, 0, arr.pop());
  }
  return rounds;
}
function makeSchedule() {
  const ids = TEAMS.map((t) => t.id);
  const base = roundRobinRounds(ids); // 9 rounds
  return [...base, ...base.slice(0, 5).map((rnd) => rnd.map((pr) => [pr[1], pr[0]]))]; // 14 rounds
}
function emptyTable() {
  const t = {};
  TEAMS.forEach((tm) => (t[tm.id] = { id: tm.id, P: 0, W: 0, L: 0, NR: 0, pts: 0, rf: 0, of: 0, ra: 0, oa: 0 }));
  return t;
}
function applyResult(table, aId, bId, aRuns, aOvers, bRuns, bOvers, winnerId) {
  const t = JSON.parse(JSON.stringify(table));
  const A = t[aId], B = t[bId];
  A.P++; B.P++;
  A.rf += aRuns; A.of += aOvers; A.ra += bRuns; A.oa += bOvers;
  B.rf += bRuns; B.of += bOvers; B.ra += aRuns; B.oa += aOvers;
  if (winnerId == null) { A.NR++; B.NR++; A.pts++; B.pts++; }
  else if (winnerId === aId) { A.W++; B.L++; A.pts += 2; }
  else { B.W++; A.L++; B.pts += 2; }
  return t;
}
function applyTableWinNoNrr(table, aId, bId, winnerId) {
  const t = JSON.parse(JSON.stringify(table));
  const A = t[aId], B = t[bId];
  A.P++; B.P++;
  if (winnerId === aId) { A.W++; B.L++; A.pts += 2; }
  else { B.W++; A.L++; B.pts += 2; }
  return t;
}
function nrr(row) {
  const f = row.of > 0 ? row.rf / row.of : 0;
  const a = row.oa > 0 ? row.ra / row.oa : 0;
  return f - a;
}
function sortedTable(table) {
  return Object.values(table).sort((x, y) => y.pts - x.pts || nrr(y) - nrr(x) || y.W - x.W);
}

/* --------------------------- commentary --------------------------------- */
const COM = {
  en: {
    dot: ["Dot ball, tight stuff.", "No run, good length.", "Beaten, well bowled.", "Defended solidly."],
    one: ["Tapped for a single.", "Quick single taken.", "Worked away for one.", "Nudged into the gap, one run."],
    two: ["Placed for a couple.", "Two runs, good running.", "Driven into the gap for two.", "Comes back for the second."],
    three: ["Three runs, hustled hard.", "Into the deep, they run three.", "Well placed, three taken."],
    four: ["Threaded through the gap — FOUR!", "Beautifully timed to the fence!", "Pierces the field, four runs!", "Cracked away to the boundary!"],
    six: ["Gone all the way — SIX!", "Launched into the crowd!", "Maximum! Off the middle of the bat.", "That's huge — into the stands!"],
    bowled: ["Timber! Stumps shattered.", "Through the gate — bowled him!", "Castled! What a delivery."],
    caught: ["Up and... taken in the deep!", "Holes out to the fielder!", "Skied it — safely pouched!"],
    cb: ["Caught and bowled, superb reflexes!", "Back to the bowler — gone!"],
    lbw: ["Big appeal — given! LBW.", "Trapped in front, finger up."],
    behind: ["Edged and taken behind!", "Feather through to the keeper!"],
    stumped: ["Quick hands — stumped!", "Beaten and stumped by a mile!"],
    runout: ["Direct hit — run out!", "Mix-up and he's short — run out!"],
    hitwicket: ["Hit wicket! Dragged it onto the stumps."],
    notout: ["Replay shows NOT OUT — decision overturned!", "Saved by the review — staying put!"],
    out: ["Replay confirms OUT — has to go.", "Decision stands — that's out."],
  },
  hi: {
    dot: ["डॉट बॉल, कसी हुई गेंद।", "कोई रन नहीं, अच्छी लेंथ।", "चकमा दे गई गेंद।", "सधा हुआ बचाव।"],
    one: ["एक रन के लिए टैप।", "तेज़ सिंगल लिया।", "गैप में खेलकर एक रन।", "नज़ाकत से एक रन।"],
    two: ["दो रन, बढ़िया दौड़।", "गैप में ड्राइव, दो रन।", "अच्छी रनिंग, दो रन।"],
    three: ["तीन रन, ज़ोरदार दौड़।", "डीप में भेजकर तीन रन।"],
    four: ["गैप से निकाला — चौका!", "बेहतरीन टाइमिंग, चौका!", "फील्ड भेदते हुए चार रन!", "सीधा बाउंड्री पार!"],
    six: ["सीधा स्टैंड्स में — छक्का!", "बहुत बड़ा शॉट, छक्का!", "बल्ले के बीच से — छक्का!", "गेंद गायब, मैक्सिमम!"],
    bowled: ["बोल्ड! स्टंप्स बिखर गए।", "गेट के बीच से — क्लीन बोल्ड!", "क्या गेंद थी — बोल्ड!"],
    caught: ["हवा में — डीप में कैच!", "फील्डर के हाथों में लपका गया!", "ऊँचा शॉट — आसान कैच!"],
    cb: ["कॉट एंड बोल्ड, ज़बरदस्त!", "गेंदबाज़ के हाथों में — आउट!"],
    lbw: ["ज़ोरदार अपील — आउट! एलबीडब्ल्यू।", "सामने फँसा, उँगली ऊपर।"],
    behind: ["किनारा लेकर विकेट के पीछे कैच!", "हल्का किनारा — कीपर के हाथों!"],
    stumped: ["तेज़ हाथ — स्टंप आउट!", "चकमा खाकर स्टंप आउट!"],
    runout: ["सीधा हिट — रन आउट!", "गड़बड़ी और वो शॉर्ट — रन आउट!"],
    hitwicket: ["हिट विकेट! गेंद स्टंप पर खींच ली।"],
    notout: ["रिप्ले में नॉट आउट — फ़ैसला पलटा!", "रिव्यू ने बचाया — टिके रहे!"],
    out: ["रिप्ले में आउट — जाना ही पड़ेगा।", "फ़ैसला कायम — आउट।"],
  },
};
const DISKEY = { "Bowled": "bowled", "Caught": "caught", "Caught & Bowled": "cb", "LBW": "lbw", "Caught behind": "behind", "Stumped": "stumped", "Run out": "runout", "Hit wicket": "hitwicket" };
function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
function lineMetaFor(lang, key) {
  const c = COM[lang] || COM.en;
  const arr = c[key] || c.dot || COM.en.dot;
  const idx = Math.floor(Math.random() * arr.length);
  const prefix = lang === "hi" ? "hi" : "en";
  return { text: arr[idx], audioId: `${prefix}_${key}_${idx}` };
}
function lineFor(lang, key) {
  return lineMetaFor(lang, key).text;
}
const VOICE_PACKS = {
  piperHindi: { root: "/voicepacks/piper-hi-pratham", manifest: "/voicepacks/piper-hi-pratham/manifest.json" },
};
const voicePackCache = {};
const voicePackAudioCache = {};
let activeVoiceAudio = null;
function speakCommentary(text, enabled, lang) {
  if (!enabled || !text || typeof window === "undefined" || !window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
  try {
    const synth = window.speechSynthesis;
    synth.cancel();
    const utter = new window.SpeechSynthesisUtterance(text.replace(/•/g, "dot"));
    const wanted = lang === "hi" ? ["hi-IN", "hi"] : ["en-IN", "en-GB", "en-US", "en"];
    const voices = synth.getVoices ? synth.getVoices() : [];
    const voice = wanted.map((tag) => voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(tag.toLowerCase()))).find(Boolean);
    if (voice) utter.voice = voice;
    utter.lang = voice?.lang || (lang === "hi" ? "hi-IN" : "en-IN");
    utter.rate = 1;
    utter.pitch = 1;
    utter.volume = 0.95;
    synth.speak(utter);
  } catch (e) {}
}
function loadVoicePackManifest(id) {
  if (!id || id === "browser" || typeof window === "undefined" || !VOICE_PACKS[id]) return Promise.resolve(null);
  if (!voicePackCache[id]) voicePackCache[id] = { data: null, promise: null };
  if (!voicePackCache[id].promise) {
    voicePackCache[id].promise = fetch(VOICE_PACKS[id].manifest)
      .then((res) => res.ok ? res.json() : null)
      .then((data) => {
        voicePackCache[id].data = data;
        return data;
      })
      .catch(() => null);
  }
  return voicePackCache[id].promise;
}
function preloadVoicePack(id) {
  loadVoicePackManifest(id).then((manifest) => {
    if (!manifest?.clips || typeof window === "undefined") return;
    voicePackAudioCache[id] ||= {};
    Object.values(manifest.clips).forEach((file) => {
      if (voicePackAudioCache[id][file]) return;
      const audio = new Audio(`${VOICE_PACKS[id].root}/${file}`);
      audio.preload = "auto";
      voicePackAudioCache[id][file] = audio;
    });
  });
}
function playVoicePackClip(voicePack, file) {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  if (activeVoiceAudio) {
    activeVoiceAudio.pause();
    activeVoiceAudio.currentTime = 0;
  }
  voicePackAudioCache[voicePack] ||= {};
  const audio = voicePackAudioCache[voicePack][file] || new Audio(`${VOICE_PACKS[voicePack].root}/${file}`);
  voicePackAudioCache[voicePack][file] = audio;
  audio.currentTime = 0;
  audio.volume = 0.95;
  activeVoiceAudio = audio;
  audio.play().catch(() => {});
}
function playVoiceCommentary(call, enabled, lang, voicePack = "browser") {
  if (!enabled) return;
  const text = typeof call === "string" ? call : call?.text;
  const audioId = typeof call === "string" ? null : call?.audioId;
  if (!text) return;
  if (!audioId || voicePack === "browser" || !VOICE_PACKS[voicePack] || typeof window === "undefined") {
    speakCommentary(text, true, lang);
    return;
  }
  const cachedManifest = voicePackCache[voicePack]?.data;
  if (cachedManifest?.clips?.[audioId]) {
    playVoicePackClip(voicePack, cachedManifest.clips[audioId]);
    return;
  }
  loadVoicePackManifest(voicePack).then((manifest) => {
    const file = manifest?.clips?.[audioId];
    if (file) playVoicePackClip(voicePack, file);
  });
}

/* ----------------------------- sound ------------------------------------ */
let actx = null;
function beep(freqs, dur, type, vol) {
  if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; } }
  try {
    const now = actx.currentTime;
    freqs.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = type || "sine"; o.frequency.value = f;
      const start = now + i * 0.07;
      g.gain.setValueAtTime(0, start);
      g.gain.linearRampToValueAtTime(vol || 0.18, start + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, start + (dur || 0.2));
      o.connect(g); g.connect(actx.destination); o.start(start); o.stop(start + (dur || 0.2) + 0.02);
    });
  } catch (e) {}
}
function sfx(kind, on) {
  if (!on) return;
  if (kind === "4") beep([523, 784], 0.18, "triangle", 0.16);
  else if (kind === "6") beep([523, 659, 880, 1047], 0.22, "triangle", 0.2);
  else if (kind === "OUT") beep([300, 180], 0.32, "sawtooth", 0.16);
  else if (kind === "win") beep([523, 659, 784, 1047, 1319], 0.28, "triangle", 0.2);
}

/* =========================== shared UI =================================== */
function Styles() {
  return (
    <style>{`
      .cp-glass{background:rgba(255,255,255,0.42);backdrop-filter:blur(16px) saturate(150%);-webkit-backdrop-filter:blur(16px) saturate(150%);border:1px solid rgba(255,255,255,0.65);box-shadow:0 8px 32px rgba(31,80,40,0.16);}
      .cp-btn{transition:transform .15s ease, box-shadow .15s ease, background .2s ease;}
      .cp-btn:hover{transform:translateY(-2px);box-shadow:0 12px 30px rgba(31,80,40,0.22);}
      .cp-btn:active{transform:translateY(0) scale(.98);}
      .cp-tab{font-variant-numeric:tabular-nums;}
      @keyframes cp-pop{0%{transform:scale(.2);opacity:0}45%{transform:scale(1.25);opacity:1}100%{transform:scale(1);opacity:1}}
      @keyframes cp-ripple{0%{transform:scale(.2);opacity:.55}100%{transform:scale(2.6);opacity:0}}
      @keyframes cp-flash{0%{opacity:0}20%{opacity:.85}100%{opacity:0}}
      @keyframes cp-spin{to{transform:rotate(360deg)}}
      @keyframes cp-fadeUp{0%{opacity:0;transform:translateY(14px)}100%{opacity:1;transform:translateY(0)}}
      @keyframes cp-bail{0%{transform:translateY(0) rotate(0)}100%{transform:translateY(34px) rotate(70deg);opacity:0}}
      @keyframes cp-conf{0%{transform:translate(0,0) rotate(0);opacity:1}100%{transform:translate(var(--dx),var(--dy)) rotate(var(--rot));opacity:0}}
      @keyframes cp-coin{0%{transform:rotateX(0)}100%{transform:rotateX(2160deg)}}
      @keyframes cp-track{0%{left:6%}100%{left:78%}}
      @keyframes cp-draw{0%{stroke-dashoffset:200}100%{stroke-dashoffset:0}}
      @keyframes cp-pulse2{0%,100%{box-shadow:0 0 0 0 rgba(34,197,94,.5)}50%{box-shadow:0 0 0 8px rgba(34,197,94,0)}}
      .cp-fade{animation:cp-fadeUp .4s ease both;}
      .cp-userrow{animation:cp-pulse2 2s ease-in-out infinite;}
      .cp-seam{animation:cp-spin 1s linear infinite;}
      @media (prefers-reduced-motion: reduce){.cp-btn,.cp-fade,.cp-seam,.cp-userrow{animation:none!important;transition:none!important}}
      input[type=range].cp-range{accent-color:#16a34a;}
    `}</style>
  );
}
const TossCoin = ({ phase, face }) => (
  <div className="relative mb-8 h-32 w-32" style={{ perspective: 700 }}>
    <div
      className="relative h-full w-full overflow-hidden rounded-full shadow-2xl ring-2 ring-amber-600/35"
      style={{ background: "linear-gradient(145deg,#fde68a,#f59e0b 52%,#92400e)", transformStyle: "preserve-3d", animation: phase === "flip" ? "cp-coin 1.7s cubic-bezier(.2,.7,.3,1) forwards" : "none" }}
    >
      <div className="absolute inset-3 rounded-full border-2 border-amber-900/25" />
      <div className="absolute inset-6 rounded-full border border-amber-50/45" />
      <div className="absolute left-1/2 top-4 -translate-x-1/2 text-sm font-black tracking-[0.24em] text-amber-900 drop-shadow-sm">IPL</div>
      <div className="absolute inset-[26%] flex items-center justify-center rounded-full bg-gradient-to-br from-amber-100 via-yellow-400 to-amber-700 shadow-inner ring-2 ring-amber-900/30">
        <span className="text-3xl font-black text-amber-950 drop-shadow-sm">
          {phase === "call" ? "?" : face === "heads" ? "H" : "T"}
        </span>
      </div>
    </div>
  </div>
);
const GameLogo = ({ size = "md" }) => {
  const big = size === "lg";
  return (
    <div className="inline-flex items-center gap-3">
      <div className={`${big ? "h-20 w-20 rounded-3xl" : "h-14 w-14 rounded-2xl"} relative flex shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-600 via-green-500 to-amber-400 shadow-xl ring-1 ring-white/70`}>
        <span className="absolute -left-5 top-2 h-16 w-16 rounded-full border-2 border-white/35" />
        <span className="absolute -right-7 bottom-0 h-20 w-20 rounded-full border-2 border-white/30" />
        <Trophy className={`${big ? "h-9 w-9" : "h-7 w-7"} relative z-10 text-white drop-shadow`} />
        <span className="absolute bottom-1.5 rounded-full bg-white/85 px-1.5 py-0.5 text-[8px] font-black tracking-wide text-emerald-700">IPL</span>
      </div>
      <div className="text-left">
        <div className={`${big ? "text-5xl" : "text-3xl"} font-black leading-none tracking-tight text-emerald-950`}>IPL Heroes</div>
        <div className={`${big ? "mt-2 text-sm" : "mt-1 text-xs"} font-bold uppercase tracking-[0.18em] text-emerald-700`}>Captain. Strategist. Champion.</div>
      </div>
    </div>
  );
};
const Shell = ({ children }) => (
  <div className="min-h-screen w-full text-emerald-950" style={{ fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Arial" }}>
    <div className="min-h-screen w-full bg-gradient-to-br from-lime-50 via-emerald-50 to-green-100">
      <div className="mx-auto max-w-4xl px-4 py-5">
        {children}
      </div>
    </div>
  </div>
);
const Eyebrow = ({ children, className = "" }) => (
  <div className={`text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-700/80 ${className}`}>{children}</div>
);
const TEAM_LOGOS = {
  csk: "/team-logos/csk.webp",
  dc: "/team-logos/dc.jpeg",
  gt: "/team-logos/gt.jpeg",
  kkr: "/team-logos/kkr.jpeg",
  lsg: "/team-logos/lsg.jpeg",
  mi: "/team-logos/mi.webp",
  pbks: "/team-logos/pbks.jpeg",
  rcb: "/team-logos/rcb.jpeg",
  rr: "/team-logos/rr.jpeg",
  srh: "/team-logos/srh.jpeg",
};
const Badge = ({ team, size = "md" }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const logo = team && TEAM_LOGOS[team.id];
  const s = size === "sm" ? "h-7 w-7 text-[11px]" : size === "lg" ? "h-12 w-12 text-base" : "h-9 w-9 text-sm";
  const pad = size === "sm" ? "p-0.5" : size === "lg" ? "p-1.5" : "p-1";
  return (
    <span className={`inline-flex ${s} ${logo && !imgFailed ? pad : ""} shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/80 bg-white font-extrabold text-white shadow`}
      style={{ background: logo && !imgFailed ? "#fff" : team.primary }}>
      {logo && !imgFailed ? (
        <img src={logo} alt={`${team.name} logo`} className="h-full w-full object-contain" loading="eager" onError={() => setImgFailed(true)} />
      ) : team.short}
    </span>
  );
};
const RolePill = ({ role }) => {
  const map = { BAT: ["bg-emerald-100 text-emerald-800", "Bat"], BOWL: ["bg-sky-100 text-sky-800", "Bowl"], AR: ["bg-amber-100 text-amber-800", "All-rounder"], WK: ["bg-fuchsia-100 text-fuchsia-800", "Keeper"] };
  const [c, t] = map[role];
  return <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${c}`}>{t}</span>;
};
const playerInitials = (name = "") => name.split(/\s+/).filter(Boolean).slice(0, 2).map((x) => x[0]).join("").toUpperCase();
const nameHash = (name = "") => [...name].reduce((s, ch) => (s * 31 + ch.charCodeAt(0)) % 997, 7);
const PLAYER_FACE_EXTS = ["webp", "jpg", "jpeg", "png"];
const PLAYER_REMOTE_PHOTOS = {
  "adil-rashid": "https://upload.wikimedia.org/wikipedia/commons/a/a3/1_13_Adil_Rashid_%28cropped%29.jpg",
  "andre-russell": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Andre_Russell_%281%29.jpg",
  "ben-duckett": "https://upload.wikimedia.org/wikipedia/commons/f/fd/3_31_Another_four_%28Ben_Duckett_cropped%29.jpg",
  "chris-jordan": "https://upload.wikimedia.org/wikipedia/commons/6/64/The_Prime_Minister_welcomes_the_World_Cup_winning_cricketers_%2852764885608%29.jpg",
  "daniel-sams": "https://upload.wikimedia.org/wikipedia/commons/1/1c/Daniel_Sams_Batting.jpg",
  "faf-du-plessis": "https://upload.wikimedia.org/wikipedia/commons/8/87/Faf_du_Plessis_2019_Boxing_Day.jpg",
  "fazalhaq-farooqi": "https://upload.wikimedia.org/wikipedia/commons/2/2a/Fazalhaq_Farooqi.jpg",
  "glenn-maxwell": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Glen_Maxwell_2026_%28cropped%29.jpg",
  "jason-behrendorff": "https://upload.wikimedia.org/wikipedia/commons/8/80/Jason_behrendorff.jpg",
  "jhye-richardson": "https://upload.wikimedia.org/wikipedia/commons/0/04/1_07_Jhye.jpg",
  "jonny-bairstow": "https://upload.wikimedia.org/wikipedia/commons/4/49/2_05_Bairstow_out.jpg",
  "kane-williamson": "https://upload.wikimedia.org/wikipedia/commons/2/2a/Kane_Williamson_in_2019.jpg",
  "kyle-mayers": "https://upload.wikimedia.org/wikipedia/commons/7/78/Kyle_Mayers_batting_at_Perth_Stadium%2C_First_Test_Australia_versus_West_Indies%2C_2_December_2022_08.jpg",
  "litton-das": "https://upload.wikimedia.org/wikipedia/commons/6/69/Liton_Das_%283%29_%28cropped%29.jpg",
  "mayank-agarwal": "https://upload.wikimedia.org/wikipedia/commons/6/61/2_38_Agarwal_mugshot.jpg",
  "moeen-ali": "https://upload.wikimedia.org/wikipedia/commons/d/d1/2018.01.06.17.47.32-Moeen_Ali_%2838876905344%29_%28cropped%29.jpg",
  "mujeeb-ur-rahman": "https://upload.wikimedia.org/wikipedia/commons/e/e1/Mujeeb_Ur_Rahman_celebrating.jpg",
  "murugan-ashwin": "https://upload.wikimedia.org/wikipedia/commons/f/f7/M_Ashwin.jpg",
  "reece-topley": "https://upload.wikimedia.org/wikipedia/commons/3/34/Reece_Topley_%28cropped%29.png",
  "rilee-rossouw": "https://upload.wikimedia.org/wikipedia/commons/1/16/RILEE_ROSSOUW_%2815706681502%29.jpg",
  "sam-curran": "https://upload.wikimedia.org/wikipedia/commons/1/1b/The_Prime_Minister_welcomes_the_World_Cup_winning_cricketers_%2852764650104%29_-_Sam_Curran_%28cropped%29.jpg",
  "sean-abbott": "https://upload.wikimedia.org/wikipedia/commons/b/bd/Sean_Abbott_playing_for_the_Sydney_Sixers.jpg",
  "shakib-al-hasan": "https://upload.wikimedia.org/wikipedia/commons/8/8f/Shakib_Al_Hasan_2023_03.jpg",
  "sikandar-raza": "https://upload.wikimedia.org/wikipedia/commons/2/2c/Sikandar_Raza_2022.jpg",
  "steve-smith": "https://upload.wikimedia.org/wikipedia/commons/1/1b/STEVE_SMITH_%2811705303043%29.jpg",
  "tymal-mills": "https://upload.wikimedia.org/wikipedia/commons/5/53/Tom_Craddock_%28left%29_and_Tymal_Mills_%28right%29_%28cropped%29.jpg",
};
const PLAYER_PHOTO_ALIASES = {
  "r-sai-kishore": "sai-kishore",
};
const playerPhotoSlug = (name = "") => name.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const PLAYER_CATALOG = (() => {
  const map = {};
  TEAMS.forEach((team) => {
    team.squad.forEach((p) => {
      map[playerPhotoSlug(p.name)] = { ...p, team };
    });
  });
  IPL_2026_AUCTION_POOL.forEach((p) => {
    const key = playerPhotoSlug(p.name);
    if (!map[key]) map[key] = p;
  });
  return map;
})();
const PLAYER_BIOS = {
  "hardik-pandya": { dob: "11 Oct 1993", birthplace: "Surat, Gujarat, India", batting: "Right handed bat", role: "Batting allrounder", bowling: "Right arm medium pacer" },
  "virat-kohli": { dob: "5 Nov 1988", birthplace: "Delhi, India", batting: "Right handed bat", role: "Top-order batter", bowling: "Right arm medium" },
  "rohit-sharma": { dob: "30 Apr 1987", birthplace: "Nagpur, Maharashtra, India", batting: "Right handed bat", role: "Opening batter", bowling: "Right arm off break" },
  "ms-dhoni": { dob: "7 Jul 1981", birthplace: "Ranchi, India", batting: "Right handed bat", role: "Wicketkeeper batter" },
  "jasprit-bumrah": { dob: "6 Dec 1993", birthplace: "Ahmedabad, Gujarat, India", batting: "Right handed bat", role: "Fast bowler", bowling: "Right arm fast" },
  "suryakumar-yadav": { dob: "14 Sep 1990", birthplace: "Mumbai, Maharashtra, India", batting: "Right handed bat", role: "Middle-order batter", bowling: "Right arm off break" },
  "ravindra-jadeja": { dob: "6 Dec 1988", birthplace: "Navagam Ghed, Gujarat, India", batting: "Left handed bat", role: "Bowling allrounder", bowling: "Slow left arm orthodox" },
  "shubman-gill": { dob: "8 Sep 1999", birthplace: "Fazilka, Punjab, India", batting: "Right handed bat", role: "Opening batter", bowling: "Right arm off break" },
  "kl-rahul": { dob: "18 Apr 1992", birthplace: "Bengaluru, Karnataka, India", batting: "Right handed bat", role: "Wicketkeeper batter" },
  "rishabh-pant": { dob: "4 Oct 1997", birthplace: "Roorkee, Uttarakhand, India", batting: "Left handed bat", role: "Wicketkeeper batter" },
  "rashid-khan": { dob: "20 Sep 1998", birthplace: "Nangarhar, Afghanistan", batting: "Right handed bat", role: "Bowling allrounder", bowling: "Right arm leg break" },
  "travis-head": { dob: "29 Dec 1993", birthplace: "Adelaide, South Australia", batting: "Left handed bat", role: "Top-order batter", bowling: "Right arm off break" },
  "pat-cummins": { dob: "8 May 1993", birthplace: "Westmead, New South Wales", batting: "Right handed bat", role: "Fast bowler", bowling: "Right arm fast" },
  "jos-buttler": { dob: "8 Sep 1990", birthplace: "Taunton, Somerset, England", batting: "Right handed bat", role: "Wicketkeeper batter" },
  "shreyas-iyer": { dob: "6 Dec 1994", birthplace: "Mumbai, Maharashtra, India", batting: "Right handed bat", role: "Top-order batter", bowling: "Right arm leg break" },
  "yashasvi-jaiswal": { dob: "28 Dec 2001", birthplace: "Suriyawan, Uttar Pradesh, India", batting: "Left handed bat", role: "Opening batter", bowling: "Right arm leg break" },
  "sanju-samson": { dob: "11 Nov 1994", birthplace: "Thiruvananthapuram, Kerala, India", batting: "Right handed bat", role: "Wicketkeeper batter" },
  "axar-patel": { dob: "20 Jan 1994", birthplace: "Anand, Gujarat, India", batting: "Left handed bat", role: "Bowling allrounder", bowling: "Slow left arm orthodox" },
  "sunil-narine": { dob: "26 May 1988", birthplace: "Arima, Trinidad and Tobago", batting: "Left handed bat", role: "Bowling allrounder", bowling: "Right arm off break" },
  "rinku-singh": { dob: "12 Oct 1997", birthplace: "Aligarh, Uttar Pradesh, India", batting: "Left handed bat", role: "Finisher" },
  "adil-rashid": { dob: "17 Feb 1988", birthplace: "Bradford, West Yorkshire, England", batting: "Right handed bat", role: "Bowler", bowling: "Right arm leg break" },
  "andre-russell": { dob: "29 Apr 1988", birthplace: "Kingston, Jamaica", batting: "Right handed bat", role: "Allrounder", bowling: "Right arm fast" },
  "atharva-ankolekar": { dob: "26 Sep 2000", birthplace: "Mumbai, Maharashtra, India", batting: "Left handed bat", role: "Allrounder", bowling: "Slow left arm orthodox" },
  "ben-duckett": { dob: "17 Oct 1994", birthplace: "Farnborough, London, England", batting: "Left handed bat", role: "Top-order batter", bowling: "Right arm off break" },
  "brandon-king": { dob: "16 Dec 1994", birthplace: "Kingston, Jamaica", batting: "Right handed bat", role: "Top-order batter" },
  "chris-jordan": { dob: "4 Oct 1988", birthplace: "Christ Church, Barbados", batting: "Right handed bat", role: "Bowler", bowling: "Right arm fast-medium" },
  "daniel-sams": { dob: "27 Oct 1992", birthplace: "Milperra, New South Wales, Australia", batting: "Right handed bat", role: "Allrounder", bowling: "Left arm fast-medium" },
  "daryl-mitchell": { dob: "20 May 1991", birthplace: "Hamilton, New Zealand", batting: "Right handed bat", role: "Batting allrounder", bowling: "Right arm medium" },
  "deepak-hooda": { dob: "19 Apr 1995", birthplace: "Rohtak, Haryana, India", batting: "Right handed bat", role: "Allrounder", bowling: "Right arm off break" },
  "devon-conway": { dob: "8 Jul 1991", birthplace: "Johannesburg, South Africa", batting: "Left handed bat", role: "Wicketkeeper batter", bowling: "Right arm medium" },
  "dian-forrester": { dob: "7 Jun 2000", birthplace: "Polokwane, Limpopo, South Africa", batting: "Left handed bat", role: "Allrounder", bowling: "Right arm fast" },
  "dwaine-pretorius": { dob: "29 Mar 1989", birthplace: "Randfontein, South Africa", batting: "Right handed bat", role: "Bowling allrounder", bowling: "Right arm medium-fast" },
  "faf-du-plessis": { dob: "13 Jul 1984", birthplace: "Pretoria, South Africa", batting: "Right handed bat", role: "Top-order batter", bowling: "Right arm leg break" },
  "fazalhaq-farooqi": { dob: "22 Sep 2000", birthplace: "Baghlan, Afghanistan", batting: "Right handed bat", role: "Bowler", bowling: "Left arm fast" },
  "glenn-maxwell": { birthplace: "Kew, Victoria, Australia", batting: "Right handed bat", role: "Batting allrounder", bowling: "Right arm off break" },
  "jason-behrendorff": { dob: "20 Apr 1990", birthplace: "Camden, New South Wales, Australia", batting: "Right handed bat", role: "Bowler", bowling: "Left arm fast-medium" },
  "jhye-richardson": { birthplace: "Murdoch, Western Australia", batting: "Right handed bat", role: "Bowler", bowling: "Right arm fast" },
  "jimmy-neesham": { birthplace: "Auckland, New Zealand", batting: "Left handed bat", role: "Batting allrounder", bowling: "Right arm medium-fast" },
  "johnson-charles": { dob: "14 Jan 1989", birthplace: "Castries, St. Lucia", batting: "Right handed bat", role: "Wicketkeeper batter" },
  "jonny-bairstow": { dob: "26 Sep 1989", birthplace: "Bradford, West Yorkshire, England", batting: "Right handed bat", role: "Wicketkeeper batter" },
  "kane-williamson": { dob: "8 Aug 1990", birthplace: "Tauranga, New Zealand", batting: "Right handed bat", role: "Top-order batter", bowling: "Right arm off break" },
  "ks-bharat": { dob: "3 Oct 1993", birthplace: "Visakhapatnam, Andhra Pradesh, India", batting: "Right handed bat", role: "Wicketkeeper batter" },
  "kusal-mendis": { dob: "2 Feb 1995", birthplace: "Moratuwa, Sri Lanka", batting: "Right handed bat", role: "Wicketkeeper batter", bowling: "Right arm leg break" },
  "kyle-mayers": { dob: "8 Sep 1992", birthplace: "Bridgetown, Barbados", batting: "Left handed bat", role: "Batting allrounder", bowling: "Right arm medium" },
  "litton-das": { dob: "13 Oct 1994", birthplace: "Dinajpur, Bangladesh", batting: "Right handed bat", role: "Wicketkeeper batter", bowling: "Right arm off break" },
  "maheesh-theekshana": { dob: "1 Aug 2000", birthplace: "Colombo, Sri Lanka", batting: "Right handed bat", role: "Bowler", bowling: "Right arm off break" },
  "mayank-agarwal": { dob: "16 Feb 1991", birthplace: "Bengaluru, Karnataka, India", batting: "Right handed bat", role: "Batter", bowling: "Right arm off break" },
  "michael-bracewell": { dob: "14 Feb 1991", birthplace: "Masterton, New Zealand", batting: "Left handed bat", role: "Batting allrounder", bowling: "Right arm off break" },
  "mitchell-owen": { dob: "16 Sep 2001", birthplace: "Hobart, Tasmania, Australia", batting: "Right handed bat", role: "Allrounder", bowling: "Right arm medium" },
  "moeen-ali": { birthplace: "Sparkhill, Birmingham, England", batting: "Left handed bat", role: "Allrounder", bowling: "Right arm off break" },
  "mohit-sharma": { dob: "18 Sep 1988", birthplace: "Ballabhgarh, Haryana, India", batting: "Right handed bat", role: "Bowler", bowling: "Right arm fast-medium" },
  "mujeeb-ur-rahman": { dob: "28 Mar 2001", birthplace: "Khost, Afghanistan", batting: "Right handed bat", role: "Bowler", bowling: "Right arm off break" },
  "murugan-ashwin": { dob: "8 Sep 1990", birthplace: "Chennai, Tamil Nadu, India", batting: "Right handed bat", role: "Bowler", bowling: "Right arm leg break" },
  "n-jagadeesan": { dob: "24 Dec 1995", birthplace: "Coimbatore, Tamil Nadu, India", batting: "Right handed bat", role: "Wicketkeeper batter" },
  "nathan-ellis": { dob: "22 Sep 1994", birthplace: "Greenacre, New South Wales, Australia", batting: "Right handed bat", role: "Bowler", bowling: "Right arm fast-medium" },
  "naveen-ul-haq": { dob: "23 Sep 1999", birthplace: "Kabul, Afghanistan", batting: "Right handed bat", role: "Bowler", bowling: "Right arm medium-fast" },
  "obed-mccoy": { dob: "4 Jan 1997", batting: "Left handed bat", role: "Bowler", bowling: "Left arm fast-medium" },
  "odean-smith": { dob: "1 Nov 1996", birthplace: "St. Elizabeth, Jamaica", batting: "Right handed bat", role: "Bowling allrounder", bowling: "Right arm fast-medium" },
  "prithvi-raj-yarra": { dob: "20 Feb 1998", birthplace: "Duggirala, Andhra Pradesh, India", batting: "Left handed bat", role: "Bowler", bowling: "Left arm medium" },
  "prithviraj-yarra": { dob: "20 Feb 1998", birthplace: "Duggirala, Andhra Pradesh, India", batting: "Left handed bat", role: "Bowler", bowling: "Left arm medium" },
  "rahmanullah-gurbaz": { dob: "28 Nov 2001", birthplace: "Kabul, Afghanistan", batting: "Right handed bat", role: "Wicketkeeper batter" },
  "reece-topley": { dob: "21 Feb 1994", birthplace: "Ipswich, Suffolk, England", batting: "Right handed bat", role: "Bowler", bowling: "Left arm fast-medium" },
  "rilee-rossouw": { dob: "9 Oct 1989", birthplace: "Bloemfontein, South Africa", batting: "Left handed bat", role: "Top-order batter", bowling: "Right arm off break" },
  "riley-meredith": { dob: "21 Jun 1996", birthplace: "Hobart, Tasmania, Australia", batting: "Right handed bat", role: "Bowler", bowling: "Right arm fast" },
  "sam-curran": { birthplace: "Northampton, Northamptonshire, England", batting: "Left handed bat", role: "Allrounder", bowling: "Left arm medium-fast" },
  "sean-abbott": { dob: "29 Feb 1992", birthplace: "Windsor, New South Wales, Australia", batting: "Right handed bat", role: "Bowling allrounder", bowling: "Right arm fast-medium" },
  "shakib-al-hasan": { dob: "24 Mar 1987", birthplace: "Magura, Bangladesh", batting: "Left handed bat", role: "Allrounder", bowling: "Slow left arm orthodox" },
  "sikandar-raza": { dob: "24 Apr 1986", birthplace: "Sialkot, Pakistan", batting: "Right handed bat", role: "Allrounder", bowling: "Right arm off break" },
  "steve-smith": { birthplace: "Kogarah, New South Wales, Australia", batting: "Right handed bat", role: "Top-order batter", bowling: "Right arm leg break" },
  "tabraiz-shamsi": { dob: "18 Feb 1990", birthplace: "Johannesburg, South Africa", batting: "Right handed bat", role: "Bowler", bowling: "Left arm wrist spin" },
  "tanveer-sangha": { dob: "26 Nov 2001", birthplace: "Sydney, New South Wales, Australia", batting: "Right handed bat", role: "Bowler", bowling: "Right arm leg break" },
  "tom-banton": { dob: "11 Nov 1998", birthplace: "Chiltern, Buckinghamshire, England", batting: "Right handed bat", role: "Batter", bowling: "Right arm off break" },
  "tymal-mills": { dob: "12 Aug 1992", birthplace: "Dewsbury, West Yorkshire, England", batting: "Right handed bat", role: "Bowler", bowling: "Left arm fast" },
};
const playerRoleText = (p) => {
  if (!p) return "Player";
  if (p.role === "WK") return "Wicketkeeper batter";
  if (p.role === "BAT") return "Batter";
  if (p.role === "BOWL") return "Bowler";
  if (p.role === "AR") return p.bat >= p.bowl ? "Batting allrounder" : "Bowling allrounder";
  return p.role || "Player";
};
const playerProfileRows = (name = "") => {
  const key = playerPhotoSlug(name);
  const photoKey = PLAYER_PHOTO_ALIASES[key] || key;
  const player = PLAYER_CATALOG[key];
  const bio = PLAYER_BIOS[key] || {};
  return [
    { label: "Role", value: bio.role || playerRoleText(player) },
    bio.dob && { label: "DOB", value: bio.dob },
    bio.birthplace && { label: "Birth place", value: bio.birthplace },
    bio.batting && { label: "Batting", value: bio.batting },
    bio.bowling && { label: "Bowling", value: bio.bowling },
    player?.bat != null && { label: "Bat skill", value: `${player.bat}/99` },
    player?.bowl != null && { label: "Bowl skill", value: `${player.bowl}/99` },
    player && { label: "Overseas", value: player.ov ? "Yes" : "No" },
    player?.team && { label: "Team", value: player.team.name },
    !bio.dob && !bio.birthplace && !bio.batting && !bio.bowling && { label: "Profile", value: PLAYER_HEADSHOTS[photoKey] || PLAYER_REMOTE_PHOTOS[photoKey] ? "Photo linked, core role data available" : "Core role and career data available" },
  ].filter(Boolean);
};
const statInt = (value) => Math.max(0, Math.round(value)).toLocaleString("en-IN");
const statDec = (value, digits = 1) => Number(value || 0).toFixed(digits);
const careerPlayerFor = (name = "") => {
  const key = playerPhotoSlug(name);
  const catalogPlayer = PLAYER_CATALOG[key];
  if (catalogPlayer?.bat != null && catalogPlayer?.bowl != null) return catalogPlayer;
  const known = knownPlayerByName(name);
  if (known) return known;
  if (catalogPlayer?.name) return playableAuctionPlayer(catalogPlayer);
  const h = nameHash(name);
  return { name, role: "BAT", bat: clamp(58 + (h % 24), 58, 82), bowl: clamp(10 + (h % 42), 10, 52), ov: false };
};
const playerCareerStats = (name = "") => {
  const player = careerPlayerFor(name);
  const key = playerPhotoSlug(name);
  const bio = PLAYER_BIOS[key] || {};
  const h = nameHash(name);
  const role = player.role || "BAT";
  const bat = clamp(player.bat ?? 58, 1, 99);
  const bowl = clamp(player.bowl ?? 20, 1, 99);
  const mainRating = Math.max(bat, bowl);
  const dobYear = Number((bio.dob || "").match(/\d{4}/)?.[0] || 0);
  const ageCareerBoost = dobYear && dobYear <= 1990 ? 76 : dobYear && dobYear <= 1994 ? 42 : dobYear && dobYear <= 1998 ? 20 : 0;
  let matches = Math.round((mainRating - 52) * 3.2 + (h % 34) + ageCareerBoost + (mainRating >= 90 ? 46 : mainRating >= 84 ? 26 : mainRating >= 78 ? 12 : 0));
  if (mainRating < 68) matches = Math.round(6 + (mainRating - 50) * 1.5 + (h % 16));
  matches = clamp(matches, 1, 260);

  const batShare = role === "BOWL" ? 0.42 : role === "AR" ? 0.74 : 0.9;
  const battingMatches = clamp(Math.round(matches * clamp(batShare + ((h % 9) - 4) / 100, 0.18, 0.96)), 1, matches);
  const battingInnings = clamp(Math.round(battingMatches * (role === "BOWL" ? 0.84 : 0.88)), 1, battingMatches);
  const avgBase = role === "BOWL"
    ? 7 + bat * 0.16
    : role === "AR"
      ? 16 + (bat - 55) * 0.42
      : 22 + (bat - 58) * 0.55;
  const batAvg = clamp(avgBase + ((h % 11) - 5) * 0.55, role === "BOWL" ? 4 : 12, role === "BOWL" ? 23 : 58);
  const dismissals = Math.max(1, Math.round(battingInnings * (role === "BOWL" ? 0.82 : 0.72)));
  const runs = Math.round(batAvg * dismissals);
  const strikeRate = clamp(96 + (bat - 52) * 1.45 + (role === "AR" ? 5 : role === "BOWL" ? -8 : 0) + (h % 15), 82, 188);
  const balls = runs > 0 ? Math.max(1, Math.round((runs * 100) / strikeRate)) : 0;
  const highest = runs < 30
    ? runs
    : clamp(Math.round(batAvg * (role === "BOWL" ? 2.1 : 2.75) + (h % 46)), role === "BOWL" ? 9 : 30, role === "BOWL" ? 62 : 142);
  const hundreds = highest >= 100 ? Math.floor(runs / 1850) + (bat >= 90 && runs > 2400 ? h % 2 : 0) : 0;
  const nineties = role === "BOWL" ? 0 : Math.max(0, Math.floor(runs / 1450) - hundreds + (highest >= 90 && highest < 100 ? 1 : 0));
  const fifties = Math.max(0, Math.floor(runs / (role === "BOWL" ? 650 : 430)) - hundreds * 2);

  const bowlsRegularly = canBowl(player);
  const bowlShare = role === "BOWL" ? 0.9 : role === "AR" ? 0.68 : bowl >= 45 ? 0.18 : 0.04;
  const bowlingMatches = bowlsRegularly || bowl >= 35 ? clamp(Math.round(matches * bowlShare), 1, matches) : 0;
  const bowlingInnings = bowlingMatches ? clamp(Math.round(bowlingMatches * (role === "BOWL" ? 0.9 : role === "AR" ? 0.76 : 0.45)), 1, bowlingMatches) : 0;
  const ballsPerInnings = role === "BOWL" ? 19 + (bowl - 70) * 0.09 : role === "AR" ? 13 + (bowl - 58) * 0.1 : 5 + Math.max(0, bowl - 40) * 0.04;
  const bowlingBalls = bowlingInnings ? clamp(Math.round(bowlingInnings * ballsPerInnings + (h % 18)), 1, matches * 24) : 0;
  const economy = bowlingBalls ? clamp(10.4 - (bowl - 52) * 0.065 + (role === "AR" ? 0.18 : 0) + ((h % 13) - 6) * 0.07, 5.7, 11.2) : 0;
  const bowlingRuns = Math.round((bowlingBalls / 6) * economy);
  const bowlingSr = bowlingBalls ? clamp(32 - (bowl - 52) * 0.22 + ((h % 11) - 5) * 0.22, 13.2, 38) : 0;
  const wickets = bowlingBalls ? Math.max(0, Math.round(bowlingBalls / bowlingSr)) : 0;
  const bowlingAvg = wickets ? bowlingRuns / wickets : 0;
  const maidens = wickets ? Math.floor(bowlingBalls / (role === "BOWL" ? 210 : 300)) : 0;
  const fourW = wickets ? Math.floor(wickets / (role === "BOWL" ? 42 : 64)) + (bowl >= 88 && wickets > 75 ? 1 : 0) : 0;
  const fiveW = fourW ? Math.floor(wickets / 115) : 0;

  return {
    batting: [
      ["Matches", statInt(battingMatches)],
      ["Innings", statInt(battingInnings)],
      ["Runs", statInt(runs)],
      ["Balls", statInt(balls)],
      ["SR", statDec(strikeRate, 1)],
      ["Avg", statDec(batAvg, 1)],
      ["HS", statInt(highest)],
      ["50s", statInt(fifties)],
      ["90s", statInt(nineties)],
      ["100s", statInt(hundreds)],
    ],
    bowling: [
      ["Matches", statInt(bowlingMatches)],
      ["Innings", statInt(bowlingInnings)],
      ["Overs", bowlingBalls ? oversStr(bowlingBalls) : "0.0"],
      ["Runs", statInt(bowlingRuns)],
      ["Wkts", statInt(wickets)],
      ["Econ", bowlingBalls ? statDec(economy, 2) : "0.00"],
      ["Avg", wickets ? statDec(bowlingAvg, 1) : "-"],
      ["Maidens", statInt(maidens)],
      ["4fers", statInt(fourW)],
      ["5fers", statInt(fiveW)],
    ],
  };
};
const PLAYER_HEADSHOT_ROWS = `
abdul-samad 2026 525
abhinandan-singh 2026 3574
abhishek-sharma 2026 212
abishek-porel 2026 1580
adam-milne 2026 157
aiden-markram 2026 287
ajay-mandal 2026 1931
ajinkya-rahane 2026 44
akash-deep 2025 1007
akash-madhwal 2026 1045
akash-singh 2026 535
akeal-hosein 2026 722
akshat-raghuwanshi 2026 1487
allah-mohammad-ghazanfar 2026 2761
aman-hakim-khan 2026 979
aman-khan 2026 979
aman-rao-perala 2026 4552
amit-kumar 2026 4559
angkrish-raghuvanshi 2026 787
aniket-verma 2026 3576
anrich-nortje 2026 142
anshul-kamboj 2026 3106
anuj-rawat 2026 534
anukul-roy 2026 160
arjun-tendulkar 2026 585
arshdeep-singh 2026 125
arshin-kulkarni 2026 2788
ashok-sharma 2026 980
ashutosh-sharma 2026 3109
ashwani-kumar 2026 3569
auqib-dar 2026 4543
auqib-nabi 2026 4543
avesh-khan 2026 109
axar-patel 2026 110
ayush-badoni 2026 985
azmatullah-omarzai 2026 1354
ben-dwarshuis 2026 632
bhuvneshwar-kumar 2026 15
blessing-muzarabani 2026 827
brijesh-sharma 2026 4551
cameron-green 2026 550
cooper-connolly 2026 848
corbin-bosch 2026 1041
daksh-kamra 2026 4548
danish-malewar 2026 4546
dasun-shanaka 2026 375
david-miller 2026 128
deepak-chahar 2026 91
devdutt-padikkal 2026 200
dewald-brevis 2026 797
dhruv-jurel 2026 1004
digvesh-rathi 2026 3565
dilshan-madushanka 2026 1018
donovan-ferreira 2026 2033
dushmantha-chameera 2026 608
eshan-malinga 2026 3339
finn-allen 2026 595
gerald-coetzee 2026 2535
glenn-phillips 2026 635
gurjapneet-singh 2026 2256
gurnoor-brar 2026 1231
hardik-pandya 2026 54
harnoor-singh 2026 784
harpreet-brar 2026 130
harsh-dubey 2026 1494
harshal-patel 2026 114
heinrich-klaasen 2026 202
himmat-singh 2026 203
ishan-kishan 2026 164
ishant-sharma 2026 50
jacob-bethell 2026 869
jacob-duffy 2026 1701
jason-holder 2026 263
jasprit-bumrah 2026 9
jayant-yadav 2026 165
jaydev-unadkat 2026 180
jitesh-sharma 2026 1000
jofra-archer 2026 181
jordan-cox 2026 3372
jos-buttler 2026 182
josh-hazlewood 2026 36
josh-inglis 2026 647
kagiso-rabada 2026 116
kamindu-mendis 2026 627
kanishk-chouhan 2026 4016
kartik-sharma 2026 4540
kartik-tyagi 2026 536
karun-nair 2026 131
khaleel-ahmed 2025 8
kl-rahul 2026 19
krains-fuletra 2026 4557
krunal-pandya 2026 17
kuldeep-sen 2026 1005
kuldeep-yadav 2026 14
kumar-kushagra 2026 3101
kwena-maphaka 2026 801
kyle-jamieson 2026 382
lhuan-dre-pretorius 2026 2827
liam-livingstone 2026 183
lockie-ferguson 2026 69
luke-wood 2026 3116
lungi-ngidi 2026 99
lungisani-ngidi 2026 99
luvnith-sisodia 2025 1009
madhav-tiwari 2026 3561
manav-suthar 2026 2443
mangesh-yadav 2026 4554
manimaran-siddharth 2026 532
manish-pandey 2026 16
marco-jansen 2026 586
marcus-stoinis 2026 23
matheesha-pathirana 2025 1014
matt-henry 2026 71
matthew-breetzke 2026 2805
matthew-short 2026 2032
mayank-markande 2026 87
mayank-rawat 2026 1228
mayank-yadav 2026 987
mitchell-marsh 2026 40
mitchell-santner 2025 75
mitchell-starc 2026 31
mohammad-izhar 2026 4545
mohammed-salahuddin-izhar 2026 4545
mohammed-shami 2026 47
mohammed-siraj 2026 63
mohsin-khan 2026 541
ms-dhoni 2026 57
mukesh-choudhary 2026 970
mukesh-kumar 2026 1462
mukul-choudhary 2026 4549
musheer-khan 2026 2813
mustafizur-rahman 2025 258
naman-dhir 2026 3107
naman-tiwari 2026 2801
nandre-burger 2026 2806
navdeep-saini 2026 207
nehal-wadhera 2026 1541
nicholas-pooran 2026 136
nishant-sindhu 2026 791
nitish-kumar-reddy 2026 1944
nitish-rana 2026 148
noor-ahmad 2026 975
nuwan-thushara 2025 813
onkar-tarmale 2026 4560
pat-cummins 2026 33
pathum-nissanka 2026 618
phil-salt 2026 1220
prabhsimran-singh 2026 137
praful-hinge 2026 4558
prashant-solanki 2026 972
prashant-veer 2026 4541
prasidh-krishna 2026 150
praveen-dubey 2026 548
pravin-dubey 2026 548
prince-yadav 2026 1225
prithvi-shaw 2026 51
priyansh-arya 2026 3571
pyla-avinash 2026 3573
quinton-de-kock 2026 170
rachin-ravindra 2026 724
raghu-sharma 2026 3869
rahul-chahar 2026 171
rahul-tewatia 2026 120
rahul-tripathi 2026 188
raj-angad-bawa 2026 781
rajat-patidar 2026 597
ramandeep-singh 2026 991
rashid-khan 2026 218
rasikh-salam 2026 172
ravi-bishnoi 2026 520
ravindra-jadeja 2026 46
rehan-ahmed 2026 874
rinku-singh 2026 152
rishabh-pant 2026 18
riyan-parag 2026 189
robin-minz 2026 3103
rohit-sharma 2026 6
romario-shepherd 2026 371
rovman-powell 2026 329
ruturaj-gaikwad 2026 102
ryan-rickelton 2026 743
sahil-parakh 2026 4542
sai-kishore 2026 544
sai-sudharsan 2026 976
sakib-hussain 2026 3104
salil-arora 2026 4556
sameer-rizvi 2026 1229
sandeep-sharma 2026 220
sanju-samson 2026 190
sarfaraz-khan 2026 139
sarthak-ranjan 2026 4203
satvik-deswal 2026 4555
saurabh-dubey 2026 1010
shahbaz-ahmed 2026 523
shahrukh-khan 2026 590
shardul-thakur 2026 105
shashank-singh 2026 191
sherfane-rutherford 2026 122
shimron-hetmyer 2026 210
shivam-dube 2026 211
shivam-mavi 2024 154
shivang-kumar 2026 4561
shreyas-gopal 2026 192
shreyas-iyer 2026 12
shubham-dubey 2026 3112
shubman-gill 2026 62
smaran-ravichandran 2026 3752
spencer-johnson 2026 2518
sunil-narine 2026 156
suryakumar-yadav 2026 174
suryansh-shedge 2026 2146
sushant-mishra 2026 1016
suyash-sharma 2026 1932
swapnil-singh 2026 1483
t-natarajan 2026 224
tejasvi-singh 2026 4281
tejasvi-singh-dahiya 2026 4281
tilak-varma 2026 993
tim-david 2026 636
tim-seifert 2026 82
travis-head 2026 37
trent-boult 2026 66
tripurana-vijay 2026 3563
tristan-stubbs 2026 1017
tushar-deshpande 2026 539
umran-malik 2026 637
urvil-patel 2026 1486
vaibhav-arora 2026 583
vaibhav-sooryavanshi 2026 3498
varun-chakravarthy 2026 140
venkatesh-iyer 2026 584
vicky-ostwal 2026 786
vignesh-puthur 2026 3566
vihaan-malhotra 2026 4012
vijaykumar-vyshak 2026 2034
vipraj-nigam 2026 3560
virat-kohli 2026 2
vishal-nishad 2026 4547
vishnu-vinod 2026 581
wanindu-hasaranga 2025 377
washington-sundar 2026 20
will-jacks 2026 1941
xavier-bartlett 2026 3572
yash-dayal 2026 978
yash-punja 2026 4553
yash-raj-punja 2026 4553
yash-thakur 2026 1550
yashasvi-jaiswal 2026 533
yudhvir-singh 2026 587
yuzvendra-chahal 2026 10
zak-foulkes 2026 3493
zeeshan-ansari 2026 3575
`;
const PLAYER_HEADSHOTS = Object.fromEntries(
  PLAYER_HEADSHOT_ROWS.trim().split("\n").map((row) => {
    const [slug, year, id] = row.trim().split(/\s+/);
    return [slug, `https://documents.iplt20.com/ipl/IPLHeadshot${year}/${id}.png`];
  })
);
const playerPhotoCandidates = (name = "") => {
  const slug = playerPhotoSlug(name);
  const photoSlug = PLAYER_PHOTO_ALIASES[slug] || slug;
  return slug ? [PLAYER_HEADSHOTS[photoSlug], PLAYER_REMOTE_PHOTOS[photoSlug], ...PLAYER_FACE_EXTS.map((ext) => `/player-faces/${slug}.${ext}`), ...PLAYER_FACE_EXTS.map((ext) => `/player-faces/${photoSlug}.${ext}`)].filter(Boolean) : [];
};
const PlayerPic = ({ name, size = "sm", onClick }) => {
  const dims = size === "lg" ? "h-12 w-12 text-sm" : size === "md" ? "h-8 w-8 text-[11px]" : "h-6 w-6 text-[9px]";
  const [extIdx, setExtIdx] = useState(0);
  useEffect(() => { setExtIdx(0); }, [name]);
  const h = nameHash(name);
  const hue = h % 360;
  const candidates = playerPhotoCandidates(name);
  const src = candidates[extIdx] || "";
  const content = (
    <>
      {src ? (
        <img src={src} alt={`${name} headshot`} className="h-full w-full object-cover" loading="lazy" onError={() => setExtIdx((i) => i + 1)} />
      ) : (
        <>
          <span className="absolute bottom-0 h-1/2 w-4/5 rounded-t-full bg-white/18" />
          <span className="relative">{playerInitials(name)}</span>
        </>
      )}
    </>
  );
  const className = `relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/70 ${dims} font-black text-white shadow-sm ${onClick ? "cursor-zoom-in focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white" : ""}`;
  const style = { background: `linear-gradient(145deg, hsl(${hue} 70% 42%), hsl(${(hue + 42) % 360} 75% 28%))` };
  if (onClick) {
    return (
      <button type="button" onClick={(e) => { e.stopPropagation(); onClick(name); }} className={className} style={style} aria-label={`Show ${name} photo`}>
        {content}
      </button>
    );
  }
  return <span className={className} style={style}>{content}</span>;
};
const PlayerName = ({ name, ov, size = "sm", className = "", onPhotoClick, status, captain = false }) => {
  const [localPhotoOpen, setLocalPhotoOpen] = useState(false);
  const handlePhotoClick = onPhotoClick || (() => setLocalPhotoOpen(true));
  const tag = status === "impact"
    ? ["Impact", "bg-emerald-100 text-emerald-700", "text-emerald-700"]
    : status === "sub"
      ? ["Sub", "bg-rose-100 text-rose-700", "text-rose-600"]
      : null;
  return (
    <>
      <span className={`inline-flex min-w-0 items-center gap-2 ${className}`}>
        <PlayerPic name={name} size={size} onClick={handlePhotoClick} />
        {captain && <span className="shrink-0 rounded-full bg-amber-100 px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wide text-amber-700">C</span>}
        {tag && <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wide ${tag[1]}`}>{tag[0]}</span>}
        <span className={`truncate ${tag ? tag[2] : ""}`}>{name}{ov ? " ✈" : ""}</span>
      </span>
      {localPhotoOpen && <PlayerPhotoModal name={name} onClose={() => setLocalPhotoOpen(false)} />}
    </>
  );
};

const CareerStatCell = ({ label, value }) => (
  <div className="min-w-0 rounded-xl bg-white/60 px-2.5 py-2">
    <div className="truncate text-[9px] font-black uppercase tracking-[0.14em] text-emerald-500">{label}</div>
    <div className="mt-0.5 break-words text-base font-black leading-tight text-emerald-950">{value}</div>
  </div>
);
const CareerStatSection = ({ title, rows }) => (
  <div>
    <div className="mb-2 flex items-center gap-2 text-left text-xs font-black uppercase tracking-[0.16em] text-emerald-700">
      <BarChart3 className="h-4 w-4" />
      {title}
    </div>
    <div className="grid grid-cols-2 gap-2">
      {rows.map(([label, value]) => <CareerStatCell key={label} label={label} value={value} />)}
    </div>
  </div>
);
const PlayerCareerStats = ({ stats }) => (
  <div className="mt-3 grid gap-4 rounded-2xl bg-white/55 p-3 text-left">
    <CareerStatSection title="Batting career" rows={stats.batting} />
    <CareerStatSection title="Bowling career" rows={stats.bowling} />
  </div>
);
const PlayerModalTab = ({ active, icon: Icon, children, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`cp-btn inline-flex items-center justify-center gap-2 rounded-2xl px-3 py-2 text-sm font-black ${active ? "bg-emerald-600 text-white shadow" : "bg-white/65 text-emerald-800"}`}
    aria-pressed={active}
  >
    <Icon className="h-4 w-4" />
    {children}
  </button>
);

function PlayerPhotoModal({ name, onClose }) {
  const candidates = useMemo(() => playerPhotoCandidates(name), [name]);
  const profileRows = useMemo(() => playerProfileRows(name), [name]);
  const careerStats = useMemo(() => playerCareerStats(name), [name]);
  const [idx, setIdx] = useState(0);
  const [tab, setTab] = useState("profile");
  useEffect(() => { setIdx(0); setTab("profile"); }, [name]);
  const h = nameHash(name);
  const hue = h % 360;
  const src = candidates[idx] || "";
  useEffect(() => {
    if (typeof document === "undefined") return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);
  const modal = (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-emerald-950/65 p-3 sm:p-4" onClick={(e) => { e.stopPropagation(); onClose(); }}>
      <div className="cp-glass max-h-[calc(100vh-2rem)] w-full max-w-2xl overflow-y-auto rounded-3xl p-4 text-center cp-fade" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <div className="min-w-0 text-left">
            <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-600">Player profile</div>
            <div className="truncate text-xl font-black text-emerald-900">{name}</div>
          </div>
          <button onClick={onClose} className="cp-btn rounded-full bg-white/60 p-1.5" aria-label="Close player photo"><X className="h-4 w-4 text-emerald-800" /></button>
        </div>
        <div className="mt-3 grid grid-cols-[96px_1fr] items-start gap-3 sm:grid-cols-[120px_1fr]">
          <div className="mx-auto flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl bg-white/60 sm:h-32 sm:w-32">
            {src ? (
              <img src={src} alt={`${name} large headshot`} className="h-full w-full object-contain" onError={() => setIdx((i) => i + 1)} />
            ) : (
              <div className="flex h-20 w-20 items-center justify-center rounded-full text-3xl font-black text-white shadow-lg sm:h-24 sm:w-24"
                style={{ background: `linear-gradient(145deg, hsl(${hue} 70% 42%), hsl(${(hue + 42) % 360} 75% 28%))` }}>
                {playerInitials(name)}
              </div>
            )}
          </div>
          <div className="min-w-0">
            <div className="grid grid-cols-2 gap-2">
              <PlayerModalTab active={tab === "profile"} icon={Info} onClick={() => setTab("profile")}>Profile</PlayerModalTab>
              <PlayerModalTab active={tab === "career"} icon={BarChart3} onClick={() => setTab("career")}>Career</PlayerModalTab>
            </div>
            {tab === "profile" && profileRows.length > 0 && (
              <div className="mt-3 grid gap-1.5 rounded-2xl bg-white/55 p-2.5 text-left">
                {profileRows.map((row) => (
                  <div key={row.label} className="flex items-start gap-2 rounded-xl bg-white/55 px-2.5 py-1.5">
                    <span className="w-20 shrink-0 text-[10px] font-black uppercase tracking-[0.14em] text-emerald-500">{row.label}</span>
                    <span className="min-w-0 flex-1 text-sm font-extrabold leading-snug text-emerald-900">{row.value}</span>
                  </div>
                ))}
              </div>
            )}
            {tab === "career" && <PlayerCareerStats stats={careerStats} />}
          </div>
        </div>
      </div>
    </div>
  );
  return typeof document !== "undefined" ? createPortal(modal, document.body) : modal;
}

const SEGCOLOR = { "0": "#94a3b8", "1": "#86efac", "2": "#4ade80", "3": "#fcd34d", "4": "#22c55e", "6": "#f59e0b", "OUT": "#ef4444" };
function OddsBar({ probs }) {
  return (
    <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/50">
      {OUTKEYS.map((k) => { const w = (probs[k] || 0) * 100; if (w < 0.5) return null; return <div key={k} style={{ width: w + "%", background: SEGCOLOR[k] }} />; })}
    </div>
  );
}
function OddsLine({ probs }) {
  const items = OUTKEYS.filter((k) => (probs[k] || 0) >= 0.01);
  return (
    <div className="flex flex-wrap gap-x-2.5 gap-y-0.5 text-[11px] font-semibold cp-tab">
      {items.map((k) => (
        <span key={k} style={{ color: k === "OUT" ? "#dc2626" : "#166534" }}>
          {k === "OUT" ? "OUT" : k}: {Math.round((probs[k] || 0) * 100)}%
        </span>
      ))}
    </div>
  );
}

/* =========================== loading ===================================== */
function Loading({ done }) {
  useEffect(() => { const t = setTimeout(done, 1700); return () => clearTimeout(t); }, [done]);
  return (
    <Shell>
      <div className="flex min-h-[80vh] flex-col items-center justify-center gap-6 cp-fade">
        <div className="text-center">
          <GameLogo size="lg" />
        </div>
        <div className="h-1.5 w-48 overflow-hidden rounded-full bg-white/60">
          <div className="h-full w-1/2 rounded-full bg-emerald-500" style={{ animation: "cp-track 1.6s ease-in-out infinite alternate" }} />
        </div>
      </div>
    </Shell>
  );
}

/* =========================== home ======================================== */
function Home({ onMode, onSettings }) {
  return (
    <Shell>
      <div className="flex items-center justify-between cp-fade">
        <GameLogo />
        <button onClick={onSettings} className="cp-glass cp-btn rounded-2xl p-3" aria-label="Settings"><SettingsIcon className="h-5 w-5 text-emerald-800" /></button>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <button onClick={() => onMode("single")} className="cp-glass cp-btn rounded-3xl p-6 text-left">
          <div className="flex items-center gap-2 text-emerald-700"><Swords className="h-5 w-5" /><Eyebrow>Quick game</Eyebrow></div>
          <div className="mt-2 text-2xl font-extrabold text-emerald-900">Single Match</div>
        </button>
        <button onClick={() => onMode("tournament")} className="cp-glass cp-btn rounded-3xl p-6 text-left">
          <div className="flex items-center gap-2 text-emerald-700"><Trophy className="h-5 w-5" /><Eyebrow>Full season</Eyebrow></div>
          <div className="mt-2 text-2xl font-extrabold text-emerald-900">Tournament</div>
        </button>
        <button onClick={() => onMode("auction")} className="cp-glass cp-btn rounded-3xl p-6 text-left sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2 text-emerald-700"><Award className="h-5 w-5" /><Eyebrow>Build squad</Eyebrow></div>
          <div className="mt-2 text-2xl font-extrabold text-emerald-900">Auction</div>
        </button>
      </div>
      <div className="mt-6 cp-glass rounded-2xl p-4 text-[13px] text-emerald-800/90 cp-fade">
        <div className="flex items-center gap-2 font-bold text-emerald-900"><Info className="h-4 w-4" /> How a ball works</div>
        <p className="mt-1">Choose <b>Safe</b> for low-risk 0/1/2, or <b>Aggressive</b> to go for 3/4/6 with a real chance of getting out. The odds shift with player skill, match phase and your field — Kohli scores freer, Bumrah shuts boundaries down.</p>
      </div>
    </Shell>
  );
}

/* ====================== auction setup ==================================== */
function AuctionTypeSelect({ onBack, onSelect }) {
  return (
    <Shell>
      <div className="flex items-center gap-3 cp-fade">
        <button onClick={onBack} className="cp-glass cp-btn rounded-xl p-2"><ArrowLeft className="h-5 w-5 text-emerald-800" /></button>
        <div>
          <Eyebrow>Auction</Eyebrow>
          <div className="text-2xl font-extrabold text-emerald-900">Choose auction type</div>
        </div>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <button onClick={() => onSelect("mega")} className="cp-glass cp-btn rounded-3xl p-5 text-left">
          <div className="flex items-center gap-2 text-emerald-700"><Trophy className="h-5 w-5" /><Eyebrow>Reset squads</Eyebrow></div>
          <div className="mt-2 text-2xl font-extrabold text-emerald-900">Mega Auction</div>
          <p className="mt-2 text-sm text-emerald-700/90">120 cr purse, retain up to 6 players, with fixed retention deductions and RTM cards for unused retention slots.</p>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[11px] font-bold text-emerald-800">
            <span className="rounded-xl bg-white/50 px-2 py-1">Final 22+</span>
            <span className="rounded-xl bg-white/50 px-2 py-1">Max 25</span>
            <span className="rounded-xl bg-white/50 px-2 py-1">OV 8</span>
          </div>
        </button>
        <button onClick={() => onSelect("mini")} className="cp-glass cp-btn rounded-3xl p-5 text-left">
          <div className="flex items-center gap-2 text-emerald-700"><Shield className="h-5 w-5" /><Eyebrow>Patch squad</Eyebrow></div>
          <div className="mt-2 text-2xl font-extrabold text-emerald-900">Mini Auction</div>
          <p className="mt-2 text-sm text-emerald-700/90">120 cr squad cap, keep many players, release the rest, then use the remaining purse and open slots for targeted buys.</p>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[11px] font-bold text-emerald-800">
            <span className="rounded-xl bg-white/50 px-2 py-1">Final 22+</span>
            <span className="rounded-xl bg-white/50 px-2 py-1">Max 25</span>
            <span className="rounded-xl bg-white/50 px-2 py-1">OV 8</span>
          </div>
        </button>
      </div>
    </Shell>
  );
}

function AuctionRoom({ type = "mega", teamMeta, retainedPlayers, startingPurse, otherTeamsNoRetentions = false, onBack, onHome, onTournament }) {
  const rules = AUCTION_RULES[type] || AUCTION_RULES.mega;
  const maxSquad = rules.maxSquad || 25;
  const minSquad = rules.minSquad || 18;
  const finalMinSquad = Math.min(maxSquad, AUCTION_FINAL_MIN_SQUAD);
  const autoSquadTarget = Math.min(maxSquad, Math.max(finalMinSquad, 22));
  const maxOverseas = rules.maxOverseas || 8;
  const [teams, setTeams] = useState(() => buildAuctionTeams(teamMeta, retainedPlayers, type, { otherTeamsNoRetentions }));
  const [auctionLocked, setAuctionLocked] = useState(false);
  const [auctionSettled, setAuctionSettled] = useState(false);
  const allRetainedNames = useMemo(() => new Set(Object.values(teams).flatMap((t) => t.retained.map((p) => p.name.toLowerCase()))), []);
  const sets = useMemo(() => makeAuctionSets(IPL_2026_AUCTION_POOL.filter((p) => !allRetainedNames.has(p.name.toLowerCase()))), [allRetainedNames]);
  const [setIdx, setSetIdx] = useState(0);
  const [lotIdx, setLotIdx] = useState(0);
  const [unsold, setUnsold] = useState([]);
  const [unsoldRound, setUnsoldRound] = useState(false);
  const [unsoldReplayCount, setUnsoldReplayCount] = useState(0);
  const [bid, setBid] = useState(null);
  const [highest, setHighest] = useState(null);
  const [countdown, setCountdown] = useState(null);
  const [rtmCase, setRtmCase] = useState(null);
  const [rtmFinalPrice, setRtmFinalPrice] = useState(0);
  const [selectedTeamId, setSelectedTeamId] = useState(teamMeta.id);
  const [showAuctionLists, setShowAuctionLists] = useState(false);
  const [showAutoWishlist, setShowAutoWishlist] = useState(false);
  const [log, setLog] = useState([`${teamMeta.short} entered the room with ${money(startingPurse)}.`]);
  const [bidTrail, setBidTrail] = useState([]);
  const [auctionEvents, setAuctionEvents] = useState([]);
  const [premiumBidActive, setPremiumBidActive] = useState(false);
  const [aiOnlyLot, setAiOnlyLot] = useState(false);
  const currentSet = unsoldRound ? { label: "Unsold List", players: unsold } : sets[setIdx];
  const currentPlayers = currentSet?.players || [];
  const player = currentPlayers[lotIdx];
  const userTeam = teams[teamMeta.id];
  const selectedTeam = teams[selectedTeamId] || userTeam;
  const squad = [...userTeam.retained, ...userTeam.bought];
  const overseas = squad.filter((p) => p.ov).length;
  const slotsLeft = Math.max(0, maxSquad - squad.length);
  const needPlayers = Math.max(0, minSquad - squad.length);
  const currentBid = bid ?? auctionPriceFloor(player);
  const currentLotKey = player ? `${unsoldRound ? "unsold" : currentSet?.key || "set"}-${setIdx}-${lotIdx}-${player.name}` : "";
  const lotRef = useRef(currentLotKey);
  const premiumBidTimersRef = useRef([]);
  const aiOnlyLotRef = useRef(false);
  const lastBidderRef = useRef(null);
  useEffect(() => { lotRef.current = currentLotKey; }, [currentLotKey]);
  useEffect(() => { aiOnlyLotRef.current = aiOnlyLot; }, [aiOnlyLot]);
  const clearPremiumBidTimers = () => {
    premiumBidTimersRef.current.forEach((timer) => clearTimeout(timer));
    premiumBidTimersRef.current = [];
  };
  useEffect(() => () => clearPremiumBidTimers(), []);
  const userLeading = highest === teamMeta.id;
  const nextBid = bid == null ? auctionPriceFloor(player) : nextAuctionBid(currentBid);
  const leadTeam = highest ? teamById(highest) : null;
  const canTeamBuy = (t, p, amount) => {
    if (!t || !p) return false;
    const teamSquad = [...t.retained, ...t.bought];
    const requiredAmount = auctionSalePrice(p, amount);
    if (teamSquad.length >= maxSquad || t.purse < requiredAmount) return false;
    if (p.ov && teamSquad.filter((x) => x.ov).length >= maxOverseas) return false;
    return true;
  };
  const eligibleAiTeams = (amount) => Object.values(teams).filter((t) => t.id !== teamMeta.id && canTeamBuy(t, player, amount));
  const pickAiTeam = (amount) => {
    const pool = eligibleAiTeams(amount);
    if (!pool.length) return null;
    return pool.sort((a, b) => (maxSquad - a.retained.length - a.bought.length) + b.purse - ((maxSquad - b.retained.length - b.bought.length) + a.purse))[0];
  };
  const recordBid = (p, retry = false, aggressive = false) => {
    const guide = auctionValueCeiling(p);
    let lo = retry ? 0.52 : 0.72;
    let hi = retry ? 0.78 : 0.92;
    if (guide >= 15) { lo = retry ? 0.7 : 0.88; hi = retry ? 0.9 : 1; }
    else if (guide >= 8) { lo = retry ? 0.64 : 0.82; hi = retry ? 0.86 : 0.98; }
    else if (guide >= 5) { lo = retry ? 0.58 : 0.76; hi = retry ? 0.82 : 0.94; }
    if (aggressive) { lo = Math.min(1, lo + 0.08); hi = Math.min(1, hi + 0.08); }
    const amount = guide * (lo + Math.random() * Math.max(0, hi - lo));
    return auctionSalePrice(p, Math.round(Math.min(guide, amount) * 10) / 10);
  };
  const canBuyPlayer = player && canTeamBuy(userTeam, player, nextBid);
  const resetLot = () => {
    clearPremiumBidTimers();
    setPremiumBidActive(false);
    aiOnlyLotRef.current = false;
    lastBidderRef.current = null;
    setAiOnlyLot(false);
    setBid(null);
    setHighest(null);
    setCountdown(null);
    setRtmCase(null);
    setBidTrail([]);
  };
  const remainingAuctionSets = () => unsoldRound
    ? [{ label: "Unsold List", players: currentPlayers.slice(lotIdx), retry: true }]
    : [
        { label: currentSet?.label || "Current Set", players: currentPlayers.slice(lotIdx), retry: false },
        ...sets.slice(setIdx + 1).map((s) => ({ ...s, retry: false })),
        ...(unsold.length ? [{ label: "Unsold List", players: unsold, retry: true }] : []),
      ];
  const visibleAuctionSets = [
    ...sets,
    ...(unsold.length ? [{ label: "Unsold List", players: unsold }] : []),
  ];
  const teamSquadList = (t) => [...(t?.retained || []), ...(t?.bought || [])];
  const settlementCandidateFrom = (p) => {
    if (p?.base != null) return p;
    const playable = playableAuctionPlayer(p);
    const value = Math.max(0.3, Math.min(18, Math.round((miniPlayerPrice(playable) || 0.3) * 10) / 10));
    return { name: p.name, role: p.role, base: Math.min(2, value), guide: value, ov: !!p.ov, capped: impact(playable) >= 70, settlement: true };
  };
  const settlementRoleFor = (teamState, seed) => {
    const roster = teamSquadList(teamState);
    if (!roster.some((p) => p.role === "WK")) return "WK";
    if (roster.filter((p) => p.role === "BOWL" || p.role === "AR").length < 8) return seed % 2 ? "BOWL" : "AR";
    return ["BAT", "BOWL", "AR"][seed % 3];
  };
  const settlementPlayerFor = (baseTeam, teamState, taken, seed) => {
    const homePlayers = [...(baseTeam.squad || [])]
      .map(settlementCandidateFrom)
      .sort((a, b) => auctionValueCeiling(b) - auctionValueCeiling(a));
    const auctionPlayers = [...IPL_2026_AUCTION_POOL]
      .sort((a, b) => auctionValueCeiling(b) - auctionValueCeiling(a) || a.base - b.base);
    for (const p of [...homePlayers, ...auctionPlayers]) {
      const key = playerKey(p.name);
      if (!key || taken.has(key)) continue;
      if (auctionPremiumFloor(p) && teamState.purse < auctionPremiumFloor(p)) continue;
      if (p.ov && teamSquadList(teamState).filter((x) => x.ov).length >= maxOverseas) continue;
      return p;
    }
    const role = settlementRoleFor(teamState, seed);
    return { name: `${baseTeam.short} Reserve ${seed}`, role, base: 0.3, guide: 0.3, ov: false, capped: false, settlement: true };
  };
  const settlementPriceFor = (teamState, p) => {
    const size = teamSquadList(teamState).length;
    const slotsLeftNow = Math.max(1, maxSquad - size);
    const minNeededAfter = Math.max(0, finalMinSquad - (size + 1));
    const reserve = minNeededAfter * 0.3;
    const spendNeeded = Math.max(0, teamState.purse - AUCTION_FINAL_PURSE_TARGET);
    const base = Math.max(0.3, auctionPriceFloor(p), auctionPremiumFloor(p));
    let amount = Math.max(base, spendNeeded / slotsLeftNow);
    if (slotsLeftNow === 1 && teamState.purse - amount >= AUCTION_FINAL_PURSE_LIMIT) amount = teamState.purse - AUCTION_FINAL_PURSE_TARGET;
    amount = Math.min(amount, Math.max(base, teamState.purse - reserve));
    return auctionBid(Math.min(teamState.purse, Math.max(base, amount)));
  };
  const settleAuctionTeams = (sourceTeams) => {
    const next = JSON.parse(JSON.stringify(sourceTeams));
    const taken = new Set(Object.values(next).flatMap((t) => teamSquadList(t).map((p) => playerKey(p.name))));
    let added = 0;
    let adjusted = 0;
    TEAMS.forEach((baseTeam, teamIndex) => {
      const teamState = next[baseTeam.id];
      if (!teamState) return;
      let guard = 1;
      while ((teamSquadList(teamState).length < finalMinSquad || (teamState.purse >= AUCTION_FINAL_PURSE_LIMIT && teamSquadList(teamState).length < maxSquad)) && guard <= 40) {
        if (teamSquadList(teamState).length >= maxSquad) break;
        const p = settlementPlayerFor(baseTeam, teamState, taken, teamIndex * 50 + guard);
        const amount = settlementPriceFor(teamState, p);
        if (!p || teamState.purse < amount) break;
        const key = playerKey(p.name);
        taken.add(key);
        teamState.bought.push({ name: p.name, role: p.role, ov: !!p.ov, price: amount, settlement: true });
        teamState.purse = auctionBid(Math.max(0, teamState.purse - amount));
        teamState.auctionSpent = auctionBid((teamState.auctionSpent || 0) + amount);
        added++;
        guard++;
      }
      if (teamState.purse >= AUCTION_FINAL_PURSE_LIMIT) {
        const adjustment = auctionBid(teamState.purse - AUCTION_FINAL_PURSE_TARGET);
        teamState.purse = auctionBid(Math.max(0, teamState.purse - adjustment));
        teamState.auctionSpent = auctionBid((teamState.auctionSpent || 0) + adjustment);
        adjusted++;
      }
    });
    return { teams: next, added, adjusted };
  };
  const addAuctionEvent = (event) => {
    setAuctionEvents((items) => [
      {
        id: `${Date.now()}-${Math.random()}`,
        type: "info",
        playerName: player?.name || "Player",
        ...event,
      },
      ...items,
    ].slice(0, 120));
  };
  const advanceLot = (message, addUnsold = false) => {
    lotRef.current = `${currentLotKey}-closed`;
    if (addUnsold && player) addAuctionEvent({ type: "unsold", playerName: player.name, message });
    setLog((l) => [message, ...l].slice(0, 8));
    if (addUnsold && player && !unsoldRound) setUnsold((u) => u.some((x) => x.name === player.name) ? u : [...u, player]);
    resetLot();
    if (lotIdx + 1 < currentPlayers.length) setLotIdx((i) => i + 1);
    else if (!unsoldRound && setIdx + 1 < sets.length) { setSetIdx((i) => i + 1); setLotIdx(0); }
    else if (!unsoldRound && (addUnsold || unsold.length > 0)) { setUnsoldRound(true); setUnsoldReplayCount(0); setLotIdx(0); }
    else setLotIdx((i) => i + 1);
  };
  const completeSale = (p, teamId, amount, note) => {
    const finalAmount = auctionSalePrice(p, amount);
    if (!p || !teamId || !canTeamBuy(teams[teamId], p, finalAmount)) return advanceLot(`${p?.name || "Player"} was passed in.`, true);
    const tm = teamById(teamId);
    setTeams((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      next[teamId].bought.push({ name: p.name, role: p.role, ov: p.ov, price: finalAmount });
      next[teamId].purse = Math.max(0, Math.round((next[teamId].purse - finalAmount) * 10) / 10);
      next[teamId].auctionSpent = Math.round((next[teamId].auctionSpent + finalAmount) * 10) / 10;
      return next;
    });
    addAuctionEvent({ type: "sold", teamId, teamShort: tm.short, teamName: tm.name, playerName: p.name, amount: finalAmount, note });
    advanceLot(`${tm.short} bought ${p.name} for ${money(finalAmount)}${note ? ` ${note}` : ""}.`);
  };
  const finalPriceForRtm = (p, bidderId, amount) => {
    const bidder = teams[bidderId];
    const suggested = auctionSalePrice(p, nextAuctionBid(amount));
    return Math.min(bidder?.purse || suggested, suggested);
  };
  const settleRtm = (ctx, useRtm, finalAmount = ctx?.amount) => {
    if (!ctx) return;
    const p = ctx.player;
    if (!useRtm || !canTeamBuy(teams[ctx.prevId], p, finalAmount)) {
      completeSale(p, ctx.bidderId, finalAmount, ctx.phase === "matchFinal" ? "after RTM challenge" : "");
      return;
    }
    const prev = teamById(ctx.prevId);
    setTeams((prevTeams) => {
      const next = JSON.parse(JSON.stringify(prevTeams));
      next[ctx.prevId].rtm = Math.max(0, (next[ctx.prevId].rtm || 0) - 1);
      return next;
    });
    completeSale(p, ctx.prevId, finalAmount, `using RTM from ${prev.short}`);
  };
  const continueRtmAfterFinalPrice = (ctx, finalAmount) => {
    const prevTeam = teams[ctx.prevId];
    const prevMeta = teamById(ctx.prevId);
    if (ctx.prevId === teamMeta.id) {
      setRtmFinalPrice(finalAmount);
      setRtmCase({ ...ctx, phase: "matchFinal", finalAmount });
      return;
    }
    const wantsAtFinal = canTeamBuy(prevTeam, ctx.player, finalAmount) && Math.random() < (auctionValueCeiling(ctx.player) >= 8 ? 0.62 : 0.38);
    setLog((l) => [`${prevMeta.short} ${wantsAtFinal ? "matched" : "declined"} final RTM price ${money(finalAmount)} for ${ctx.player.name}.`, ...l].slice(0, 8));
    settleRtm(ctx, wantsAtFinal, finalAmount);
  };
  const askFinalPrice = (ctx) => {
    const finalAmount = finalPriceForRtm(ctx.player, ctx.bidderId, ctx.amount);
    if (ctx.bidderId === teamMeta.id) {
      setRtmFinalPrice(finalAmount);
      setRtmCase({ ...ctx, phase: "finalPrice", finalAmount });
    } else {
      setLog((l) => [`${teamById(ctx.bidderId).short} sets final RTM price at ${money(finalAmount)}.`, ...l].slice(0, 8));
      continueRtmAfterFinalPrice(ctx, finalAmount);
    }
  };
  const sellTo = (teamId, amount) => {
    if (!player || !teamId || !canTeamBuy(teams[teamId], player, amount)) return advanceLot(`${player?.name || "Player"} was passed in.`, true);
    if (needsPremiumBidding(player, amount)) {
      if (resolvePremiumBid(amount, teamId)) return;
      return advanceLot(`${player.name} did not reach the big-player bidding mark and went unsold.`, true);
    }
    const saleAmount = auctionSalePrice(player, amount);
    const prevId = previousTeamIdFor(player);
    const prevTeam = prevId ? teams[prevId] : null;
    const rtmAvailable = prevId && prevId !== teamId && prevTeam?.rtm > 0 && canTeamBuy(prevTeam, player, saleAmount);
    if (!rtmAvailable) {
      completeSale(player, teamId, saleAmount);
      return;
    }
    const ctx = { phase: "askPrev", player, bidderId: teamId, prevId, amount: saleAmount };
    setCountdown(null);
    if (prevId === teamMeta.id) {
      setRtmCase(ctx);
      setLog((l) => [`${teamMeta.short} can use RTM for ${player.name}.`, ...l].slice(0, 8));
      return;
    }
    const wantsRtm = Math.random() < (auctionValueCeiling(player) >= 8 ? 0.74 : 0.46);
    setLog((l) => [`${teamById(prevId).short} ${wantsRtm ? "wants" : "declines"} RTM for ${player.name}.`, ...l].slice(0, 8));
    if (wantsRtm) askFinalPrice(ctx);
    else completeSale(player, teamId, saleAmount);
  };
  useEffect(() => {
    if (countdown == null || !highest || !player) return undefined;
    if (countdown <= 0) {
      if (aiOnlyLot) {
        aiOnlyLotRef.current = false;
        setAiOnlyLot(false);
        sellTo(highest, currentBid);
        return undefined;
      }
      if (needsPremiumBidding(player, currentBid)) {
        setCountdown(null);
        resolvePremiumBid(currentBid, highest);
        return undefined;
      }
      sellTo(highest, currentBid);
      return undefined;
    }
    const t = setTimeout(() => setCountdown((c) => c == null ? null : c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown, highest, player, currentBid, aiOnlyLot]);
  const addBidTrail = (teamId, amount) => {
    if (!teamId || amount == null) return;
    setBidTrail((trail) => {
      const last = trail[trail.length - 1];
      if (last && last.teamId === teamId && last.amount === amount) return trail;
      return [...trail, { teamId, amount }].slice(-240);
    });
  };
  const setLead = (teamId, amount, message, seconds = AUCTION_FINAL_COUNTDOWN_SECONDS) => {
    const t = teamById(teamId);
    lastBidderRef.current = teamId;
    setBid(amount);
    setHighest(teamId);
    setCountdown(seconds);
    addBidTrail(teamId, amount);
    addAuctionEvent({ type: "bid", teamId, teamShort: t?.short || "Team", teamName: t?.name || "Team", playerName: player?.name || "Player", amount });
    setLog((l) => [message, ...l].slice(0, 8));
  };
  const scheduleAiLead = (teamId, amount, message, expectedLotKey = currentLotKey, seconds) => {
    const timer = setTimeout(() => {
      if (lotRef.current === expectedLotKey) setLead(teamId, amount, message, seconds);
    }, auctionAiBidDelay());
    premiumBidTimersRef.current.push(timer);
  };
  const needsPremiumBidding = (p, amount) => {
    const floor = auctionPremiumFloor(p);
    return floor > 0 && auctionBid(amount || 0) < floor;
  };
  const resolvePremiumBid = (fromAmount, blockedTeamId) => {
    if (!player) return false;
    if (premiumBidActive) return true;
    const floor = auctionPremiumFloor(player);
    if (!floor || auctionBid(fromAmount || 0) >= floor) return false;
    const candidates = Object.values(teams)
      .filter((t) => t.id !== teamMeta.id && t.id !== blockedTeamId && canTeamBuy(t, player, floor))
      .sort((a, b) => {
        const aNeed = Math.max(0, minSquad - (a.retained.length + a.bought.length));
        const bNeed = Math.max(0, minSquad - (b.retained.length + b.bought.length));
        return bNeed - aNeed || b.purse - a.purse || Math.random() - 0.5;
      });
    const challenger = candidates.find((t) => canTeamBuy(t, player, auctionPremiumFinalPrice(player, fromAmount, t.purse, t.id)));
    if (!challenger) return false;
    const finalAmount = auctionPremiumFinalPrice(player, fromAmount, challenger.purse, challenger.id);
    clearPremiumBidTimers();
    const lotKey = currentLotKey;
    const amountSteps = [];
    for (let amount = nextAuctionBid(fromAmount || auctionPriceFloor(player)); amount <= finalAmount + 0.001; amount = nextAuctionBid(amount)) {
      amountSteps.push(amount);
    }
    if (!amountSteps.length) return false;
    const bidderPool = Object.values(teams)
      .filter((t) => t.id !== teamMeta.id && canTeamBuy(t, player, floor))
      .sort((a, b) => b.purse - a.purse || Math.random() - 0.5);
    let elapsedMs = 0;
    setPremiumBidActive(true);
    setCountdown(null);
    setLog((l) => [`AI teams are bidding for ${player.name}...`, ...l].slice(0, 8));
    amountSteps.forEach((amount, idx) => {
      elapsedMs += 1000 + Math.floor(auctionHash01(`${player.name}-${idx}-${amount}`) * 1000);
      const timer = setTimeout(() => {
        if (lotRef.current !== lotKey) return;
        const isFinal = idx === amountSteps.length - 1;
        const affordable = bidderPool.filter((t) => canTeamBuy(t, player, amount));
        let bidder = isFinal ? challenger : (affordable[idx % Math.max(1, affordable.length)] || challenger);
        if (lastBidderRef.current === bidder.id) {
          const alternate = affordable.find((t) => t.id !== lastBidderRef.current);
          if (!alternate) {
            if (isFinal) {
              setPremiumBidActive(false);
              setCountdown(AUCTION_FINAL_COUNTDOWN_SECONDS);
              setLog((l) => [`${teamById(lastBidderRef.current).short} has the final bid for ${player.name}.`, ...l].slice(0, 8));
            }
            return;
          }
          bidder = alternate;
        }
        lastBidderRef.current = bidder.id;
        setBid(amount);
        setHighest(bidder.id);
        setCountdown(isFinal ? AUCTION_FINAL_COUNTDOWN_SECONDS : null);
        addBidTrail(bidder.id, amount);
        addAuctionEvent({ type: "bid", teamId: bidder.id, teamShort: teamById(bidder.id)?.short || "Team", teamName: teamById(bidder.id)?.name || "Team", playerName: player.name, amount });
        if (isFinal) {
          setPremiumBidActive(false);
          setLog((l) => [`${teamById(challenger.id).short} leads at ${money(finalAmount)} for ${player.name}.`, ...l].slice(0, 8));
        }
      }, elapsedMs);
      premiumBidTimersRef.current.push(timer);
    });
    return true;
  };
  useEffect(() => {
    if (!player || aiOnlyLot || auctionLocked || rtmCase || !highest || countdown == null || !needsPremiumBidding(player, currentBid)) return undefined;
    const t = setTimeout(() => {
      resolvePremiumBid(currentBid, highest);
    }, auctionAiBidDelay());
    return () => clearTimeout(t);
  }, [player?.name, aiOnlyLot, auctionLocked, rtmCase, highest, countdown, currentBid, teams]);
  const startAiOnlyPassAuction = () => {
    if (!player) return;
    clearPremiumBidTimers();
    const lotKey = currentLotKey;
    const firstAmount = highest ? nextAuctionBid(currentBid) : auctionPriceFloor(player);
    const aiTeams = Object.values(teams).filter((t) => t.id !== teamMeta.id);
    const canBidFirst = aiTeams.filter((t) => canTeamBuy(t, player, firstAmount));
    if (!canBidFirst.length) {
      setPremiumBidActive(false);
      aiOnlyLotRef.current = false;
      setAiOnlyLot(false);
      advanceLot(`No AI team had purse for ${player.name}.`, true);
      return;
    }

    let targetAmount = auctionBid(Math.max(firstAmount, recordBid(player, unsoldRound, true), auctionPremiumFloor(player)));
    while (targetAmount >= firstAmount && !aiTeams.some((t) => canTeamBuy(t, player, targetAmount))) {
      targetAmount = previousAuctionBid(targetAmount);
    }
    if (targetAmount < firstAmount) {
      setPremiumBidActive(false);
      aiOnlyLotRef.current = false;
      setAiOnlyLot(false);
      advanceLot(`No AI team could outbid for ${player.name}.`, true);
      return;
    }

    const finalCandidates = aiTeams
      .filter((t) => canTeamBuy(t, player, targetAmount))
      .sort((a, b) => {
        const aNeed = Math.max(0, minSquad - (a.retained.length + a.bought.length));
        const bNeed = Math.max(0, minSquad - (b.retained.length + b.bought.length));
        return bNeed - aNeed || b.purse - a.purse || Math.random() - 0.5;
      });
    const finalBidder = finalCandidates[0];
    if (!finalBidder) {
      setPremiumBidActive(false);
      aiOnlyLotRef.current = false;
      setAiOnlyLot(false);
      advanceLot(`No AI team could buy ${player.name}.`, true);
      return;
    }

    const amountSteps = [];
    for (let amount = firstAmount; amount <= targetAmount + 0.001; amount = nextAuctionBid(amount)) {
      amountSteps.push(amount);
    }
    const bidderPool = aiTeams
      .filter((t) => canTeamBuy(t, player, firstAmount))
      .sort((a, b) => b.purse - a.purse || Math.random() - 0.5);
    const passBids = [];
    let lastPassBidderId = highest && highest !== teamMeta.id ? highest : null;
    for (let idx = 0; idx < amountSteps.length; idx++) {
      const amount = amountSteps[idx];
      const affordable = bidderPool.filter((t) => canTeamBuy(t, player, amount));
      const candidates = affordable.filter((t) => t.id !== lastPassBidderId);
      if (!candidates.length) break;
      const isTargetFinal = idx === amountSteps.length - 1;
      const preferredFinal = isTargetFinal && finalBidder.id !== lastPassBidderId && canTeamBuy(finalBidder, player, amount)
        ? finalBidder
        : null;
      const bidder = preferredFinal || candidates[idx % candidates.length];
      passBids.push({ amount, bidder });
      lastPassBidderId = bidder.id;
    }
    if (!passBids.length) {
      setPremiumBidActive(false);
      aiOnlyLotRef.current = false;
      setAiOnlyLot(false);
      if (highest && highest !== teamMeta.id && canTeamBuy(teams[highest], player, currentBid)) {
        sellTo(highest, currentBid);
        return;
      }
      advanceLot(`No AI team could bid for ${player.name}.`, true);
      return;
    }

    let elapsedMs = 0;
    aiOnlyLotRef.current = true;
    setAiOnlyLot(true);
    setPremiumBidActive(true);
    setCountdown(null);
    setLog((l) => [`${teamMeta.short} passed. AI teams continue bidding for ${player.name}.`, ...l].slice(0, 8));
    passBids.forEach(({ amount, bidder }, idx) => {
      elapsedMs += auctionPassBidDelay();
      const timer = setTimeout(() => {
        if (lotRef.current !== lotKey) return;
        const isFinal = idx === passBids.length - 1;
        let liveBidder = bidder;
        if (lastBidderRef.current === liveBidder.id) {
          const alternate = bidderPool.find((t) => t.id !== lastBidderRef.current && canTeamBuy(t, player, amount));
          if (!alternate) {
            if (isFinal) {
              setPremiumBidActive(false);
              setCountdown(AUCTION_FINAL_COUNTDOWN_SECONDS);
              setLog((l) => [`${teamById(lastBidderRef.current).short} has the final bid for ${player.name}.`, ...l].slice(0, 8));
            }
            return;
          }
          liveBidder = alternate;
        }
        setLead(
          liveBidder.id,
          amount,
          `${teamById(liveBidder.id).short} bids ${money(amount)} for ${player.name}.`,
          isFinal ? AUCTION_FINAL_COUNTDOWN_SECONDS : null
        );
        if (isFinal) {
          setPremiumBidActive(false);
          setLog((l) => [`${teamById(liveBidder.id).short} has the final bid for ${player.name}.`, ...l].slice(0, 8));
        }
      }, elapsedMs);
      premiumBidTimersRef.current.push(timer);
    });
  };
  const pass = () => {
    if (!player || aiOnlyLot) return;
    startAiOnlyPassAuction();
  };
  const bidNow = () => {
    if (!player || !canBuyPlayer) return;
    clearPremiumBidTimers();
    setPremiumBidActive(false);
    setCountdown(null);
    const userBid = nextBid;
    const marketCeiling = auctionValueCeiling(player);
    const aiFights = userBid < marketCeiling && Math.random() < (marketCeiling >= 8 ? 0.92 : userBid < marketCeiling * 0.75 ? 0.76 : 0.38);
    setLead(teamMeta.id, userBid, `${teamMeta.short} bids ${money(userBid)} for ${player.name}.`);
    if (aiFights) {
      const aiBid = nextAuctionBid(userBid);
      const ai = pickAiTeam(aiBid);
      if (ai) scheduleAiLead(ai.id, aiBid, `${teamById(ai.id).short} counters at ${money(aiBid)}.`);
    }
  };
  const openAuctionLot = () => {
    if (!player) return;
    const amount = auctionPriceFloor(player);
    const ai = pickAiTeam(amount);
    const noBidChance = auctionValueCeiling(player) >= 10 ? 0 : player.guide >= 5 ? 0.02 : unsoldRound ? 0.28 : 0.14;
    if (!ai || Math.random() < noBidChance) advanceLot(`No team bid for ${player.name}.`, true);
    else setLead(ai.id, amount, `${teamById(ai.id).short} opens bidding for ${player.name} at ${money(amount)}.`);
  };
  useEffect(() => {
    if (!player || aiOnlyLot || auctionLocked || squad.length >= maxSquad || highest || bid != null || rtmCase) return undefined;
    const lotKey = currentLotKey;
    const t = setTimeout(() => {
      if (lotRef.current === lotKey && !aiOnlyLotRef.current) openAuctionLot();
    }, auctionAiBidDelay());
    return () => clearTimeout(t);
  }, [player?.name, aiOnlyLot, auctionLocked, squad.length, maxSquad, highest, bid, rtmCase, unsoldRound]);
  const skipSet = () => {
    if (!currentSet) return;
    const remaining = currentPlayers.slice(lotIdx);
    if (!unsoldRound) setUnsold((u) => {
      const names = new Set(u.map((p) => p.name));
      return [...u, ...remaining.filter((p) => !names.has(p.name))];
    });
    setLog((l) => [`Skipped ${currentSet.label}; ${remaining.length} lot${remaining.length === 1 ? "" : "s"} moved to unsold list.`, ...l].slice(0, 8));
    resetLot();
    if (!unsoldRound && setIdx + 1 < sets.length) { setSetIdx((i) => i + 1); setLotIdx(0); }
    else if (!unsoldRound && remaining.length) { setUnsoldRound(true); setLotIdx(0); }
    else setLotIdx(currentPlayers.length);
  };
  const autoPlayAuction = (wishlistNames = []) => {
    resetLot();
    setShowAutoWishlist(false);
    const nextTeams = JSON.parse(JSON.stringify(teams));
    const autoUnsold = [];
    const wishlist = new Set(wishlistNames.map((name) => playerKey(name)));
    const wishlistBought = [];
    const trackAutoUnsold = (p) => {
      if (p && !autoUnsold.some((x) => x.name === p.name)) autoUnsold.push(p);
    };
    const startedSets = remainingAuctionSets();
    const canBuyFrom = (t, p, amount) => {
      const teamSquad = [...t.retained, ...t.bought];
      const requiredAmount = auctionSalePrice(p, amount);
      if (teamSquad.length >= maxSquad || t.purse < requiredAmount) return false;
      if (p.ov && teamSquad.filter((x) => x.ov).length >= maxOverseas) return false;
      return true;
    };
    const buyFor = (teamId, p, amount, allowRtm = true) => {
      let buyerId = teamId;
      let finalAmount = auctionSalePrice(p, amount);
      if (!canBuyFrom(nextTeams[buyerId], p, finalAmount)) return false;
      const prevId = previousTeamIdFor(p);
      const prevTeam = prevId ? nextTeams[prevId] : null;
      if (allowRtm && prevId && prevId !== teamId && prevTeam?.rtm > 0 && canBuyFrom(prevTeam, p, amount)) {
        const guide = auctionValueCeiling(p);
        finalAmount = auctionSalePrice(p, Math.min(nextTeams[teamId].purse, Math.round(Math.max(amount, guide * (guide >= 8 ? 0.9 : 0.78)) * 10) / 10));
        const matchChance = guide >= 8 ? 0.58 : 0.32;
        if (canBuyFrom(prevTeam, p, finalAmount) && Math.random() < matchChance) {
          buyerId = prevId;
          nextTeams[prevId].rtm = Math.max(0, (nextTeams[prevId].rtm || 0) - 1);
        }
      }
      nextTeams[buyerId].bought.push({ name: p.name, role: p.role, ov: p.ov, price: finalAmount });
      nextTeams[buyerId].purse = Math.max(0, Math.round((nextTeams[buyerId].purse - finalAmount) * 10) / 10);
      nextTeams[buyerId].auctionSpent = Math.round((nextTeams[buyerId].auctionSpent + finalAmount) * 10) / 10;
      return true;
    };
    const userSquadSize = () => nextTeams[teamMeta.id].retained.length + nextTeams[teamMeta.id].bought.length;
    const keepsAutoReserve = (t, p, amount) => {
      const remainingTarget = Math.max(0, autoSquadTarget - (t.retained.length + t.bought.length + 1));
      return t.purse - auctionSalePrice(p, amount) >= remainingTarget * 0.3;
    };
    const roleNeed = (t, p) => {
      const teamSquad = [...t.retained, ...t.bought];
      const keepers = teamSquad.filter((x) => x.role === "WK").length;
      const bowlers = teamSquad.filter((x) => x.role === "BOWL" || x.role === "AR").length;
      let score = Math.max(0, minSquad - teamSquad.length) * 4 + Math.max(0, maxSquad - teamSquad.length) * 0.25;
      if (p.role === "WK" && keepers < 2) score += 5;
      if ((p.role === "BOWL" || p.role === "AR") && bowlers < 7) score += 3;
      if (p.guide >= 7) score += 1.5;
      return score + Math.random() * 2;
    };
    const autoPrice = (p, retry) => {
      const guide = auctionValueCeiling(p);
      let lo = retry ? 0.52 : 0.72;
      let hi = retry ? 0.78 : 0.92;
      if (guide >= 15) { lo = retry ? 0.7 : 0.88; hi = retry ? 0.9 : 1; }
      else if (guide >= 8) { lo = retry ? 0.64 : 0.82; hi = retry ? 0.86 : 0.98; }
      else if (guide >= 5) { lo = retry ? 0.58 : 0.76; hi = retry ? 0.82 : 0.94; }
      const factor = lo + Math.random() * Math.max(0, hi - lo);
      return auctionSalePrice(p, Math.round(Math.min(guide, guide * factor) * 10) / 10);
    };
    for (const set of startedSets) {
      for (const p of set.players) {
        const initialAmount = autoPrice(p, set.retry);
        const userAutoBuy = nextTeams[teamMeta.id];
        if (wishlist.has(playerKey(p.name)) && canBuyFrom(userAutoBuy, p, initialAmount)) {
          if (buyFor(teamMeta.id, p, initialAmount, false)) wishlistBought.push(p.name);
          continue;
        }
        const userNeedsPlayers = userSquadSize() < autoSquadTarget;
        const userOpenAmount = auctionPriceFloor(p);
        const affordableUserPick = userOpenAmount <= 2 || userSquadSize() < minSquad;
        if (userNeedsPlayers && affordableUserPick && canBuyFrom(userAutoBuy, p, userOpenAmount) && keepsAutoReserve(userAutoBuy, p, userOpenAmount)) {
          buyFor(teamMeta.id, p, userOpenAmount, false);
          continue;
        }
        let candidates = Object.values(nextTeams).filter((t) => canBuyFrom(t, p, initialAmount));
        if (!candidates.length || (!set.retry && Math.random() < 0.16)) {
          trackAutoUnsold(p);
          continue;
        }
        candidates = candidates.sort((a, b) => roleNeed(b, p) - roleNeed(a, p));
        const buyer = candidates[0];
        const pressure = candidates.length > 3 ? 1.1 : candidates.length > 1 ? 1.04 : 1;
        const amount = Math.min(buyer.purse, Math.round(initialAmount * pressure * 10) / 10);
        buyFor(buyer.id, p, amount);
      }
    }
    for (const p of autoUnsold) {
      const amount = autoPrice(p, true);
      const candidates = Object.values(nextTeams).filter((t) => canBuyFrom(t, p, amount)).sort((a, b) => roleNeed(b, p) - roleNeed(a, p));
      if (candidates.length && Math.random() < 0.62) buyFor(candidates[0].id, p, amount);
    }
    const taken = new Set(Object.values(nextTeams).flatMap((t) => [...t.retained, ...t.bought].map((p) => p.name.toLowerCase())));
    if (userSquadSize() < finalMinSquad) {
      for (const p of autoUnsold) {
      if (userSquadSize() >= finalMinSquad) break;
      if (taken.has(p.name.toLowerCase())) continue;
      const amount = auctionPriceFloor(p);
      if (!canBuyFrom(nextTeams[teamMeta.id], p, amount)) continue;
      buyFor(teamMeta.id, p, amount, false);
      taken.add(p.name.toLowerCase());
    }
    }
    const fillCandidates = IPL_2026_AUCTION_POOL
      .filter((p) => !taken.has(p.name.toLowerCase()))
      .sort((a, b) => a.base - b.base || impact(b) - impact(a));
    for (const p of fillCandidates) {
      if (userSquadSize() >= autoSquadTarget) break;
      const amount = auctionPriceFloor(p);
      if (!canBuyFrom(nextTeams[teamMeta.id], p, amount)) continue;
      buyFor(teamMeta.id, p, amount, false);
      taken.add(p.name.toLowerCase());
    }
    const userFinal = nextTeams[teamMeta.id];
    setTeams(nextTeams);
    setUnsold([]);
    setUnsoldRound(false);
    setSetIdx(sets.length);
    setLotIdx(0);
    setLog((l) => [
      `Auction autoplay complete: ${teamMeta.short} reached ${userFinal.retained.length + userFinal.bought.length} players before final settlement.`,
      wishlistNames.length ? `Wishlist bought: ${wishlistBought.length}/${wishlistNames.length}${wishlistBought.length ? ` (${wishlistBought.join(", ")})` : ""}.` : null,
      ...l,
    ].filter(Boolean).slice(0, 8));
  };
  const fillUserToMinimum = () => {
    let added = 0;
    resetLot();
    setTeams((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      const canBuyDirect = (t, p, amount) => {
        const teamSquad = [...t.retained, ...t.bought];
        const requiredAmount = auctionSalePrice(p, amount);
        if (teamSquad.length >= maxSquad || t.purse < requiredAmount) return false;
        if (p.ov && teamSquad.filter((x) => x.ov).length >= maxOverseas) return false;
        return true;
      };
      const userSquadSize = () => next[teamMeta.id].retained.length + next[teamMeta.id].bought.length;
      const taken = new Set(Object.values(next).flatMap((t) => [...t.retained, ...t.bought].map((p) => p.name.toLowerCase())));
      const candidates = IPL_2026_AUCTION_POOL
        .filter((p) => !taken.has(p.name.toLowerCase()))
        .sort((a, b) => a.base - b.base || impact(b) - impact(a));
      for (const p of candidates) {
        if (userSquadSize() >= finalMinSquad) break;
        const amount = auctionPriceFloor(p);
        if (!canBuyDirect(next[teamMeta.id], p, amount)) continue;
        const finalAmount = auctionSalePrice(p, amount);
        next[teamMeta.id].bought.push({ name: p.name, role: p.role, ov: p.ov, price: finalAmount });
        next[teamMeta.id].purse = Math.max(0, Math.round((next[teamMeta.id].purse - finalAmount) * 10) / 10);
        next[teamMeta.id].auctionSpent = Math.round((next[teamMeta.id].auctionSpent + finalAmount) * 10) / 10;
        taken.add(p.name.toLowerCase());
        added++;
      }
      return next;
    });
    setLog((l) => [
      added > 0 ? `${teamMeta.short} added ${added} player${added === 1 ? "" : "s"} toward the final squad size.` : `${teamMeta.short} could not add more players within purse and overseas limits.`,
      ...l,
    ].slice(0, 8));
  };
  const hasMinimumSquad = squad.length >= minSquad;
  const lotsExhausted = !player;
  const rawDone = auctionLocked || squad.length >= maxSquad || (lotsExhausted && hasMinimumSquad);
  const settlingAuction = rawDone && !auctionSettled;
  const done = rawDone && auctionSettled;
  useEffect(() => {
    if (!rawDone || auctionSettled || rtmCase) return undefined;
    const t = setTimeout(() => {
      const result = settleAuctionTeams(teams);
      setTeams(result.teams);
      setAuctionLocked(true);
      setAuctionSettled(true);
      setLog((l) => [
        `Final settlement complete: every team now has ${finalMinSquad}-${maxSquad} players and under ${money(AUCTION_FINAL_PURSE_LIMIT)} purse.`,
        result.added ? `${result.added} settlement signing${result.added === 1 ? "" : "s"} added across teams.` : null,
        ...l,
      ].filter(Boolean).slice(0, 8));
    }, 250);
    return () => clearTimeout(t);
  }, [rawDone, auctionSettled, rtmCase, teams, finalMinSquad, maxSquad]);
  useEffect(() => {
    if (!lotsExhausted || hasMinimumSquad || unsoldReplayCount >= 2 || rtmCase) return undefined;
    const ownedNames = new Set(Object.values(teams).flatMap((t) => [...t.retained, ...t.bought].map((p) => p.name.toLowerCase())));
    const replayList = unsold.length ? unsold : IPL_2026_AUCTION_POOL.filter((p) => !ownedNames.has(p.name.toLowerCase()));
    if (!replayList.length) return undefined;
    const t = setTimeout(() => {
      setBid(null);
      setHighest(null);
      setCountdown(null);
      setRtmCase(null);
      setUnsold(replayList);
      setUnsoldRound(true);
      setLotIdx(0);
      setUnsoldReplayCount((c) => c + 1);
      setLog((l) => [`Minimum squad not reached. Running the unsold list again for ${teamMeta.short}.`, ...l].slice(0, 8));
    }, 350);
    return () => clearTimeout(t);
  }, [lotsExhausted, hasMinimumSquad, unsold, unsoldReplayCount, rtmCase, teamMeta.short, teams]);

  return (
    <Shell>
      <div className="flex items-center gap-3 cp-fade">
        <button onClick={onBack} className="cp-glass cp-btn rounded-xl p-2"><ArrowLeft className="h-5 w-5 text-emerald-800" /></button>
        <Badge team={teamMeta} />
        <div>
          <Eyebrow>{rules.name} room</Eyebrow>
          <div className="text-xl font-extrabold text-emerald-900">{teamMeta.name}</div>
        </div>
        <div className="ml-auto flex flex-wrap justify-end gap-2">
          <button onClick={() => setShowAuctionLists(true)} className="cp-glass cp-btn rounded-xl px-3 py-2 text-xs font-bold text-emerald-800">Auction lists</button>
          <button disabled={!!rtmCase} onClick={() => setShowAutoWishlist(true)} className={`cp-glass cp-btn rounded-xl px-3 py-2 text-xs font-bold text-emerald-800 ${rtmCase ? "opacity-50" : ""}`}>Auto auction</button>
          <button disabled={!!rtmCase || needPlayers > 0} onClick={() => setAuctionLocked(true)} className={`cp-glass cp-btn rounded-xl px-3 py-2 text-xs font-bold text-emerald-800 ${rtmCase || needPlayers > 0 ? "opacity-50" : ""}`}>{needPlayers > 0 ? `Need ${needPlayers}` : "Lock squad"}</button>
          <button onClick={onHome} className="cp-glass cp-btn rounded-xl px-3 py-2 text-xs font-bold text-emerald-800">Exit</button>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-4">
        <div className="cp-glass rounded-2xl p-3">
          <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-600">Purse</div>
          <div className="mt-1 text-2xl font-black text-emerald-900">{money(userTeam.purse)}</div>
        </div>
        <div className="cp-glass rounded-2xl p-3">
          <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-600">Squad</div>
          <div className="mt-1 text-2xl font-black text-emerald-900">{squad.length}/{maxSquad}</div>
        </div>
        <div className="cp-glass rounded-2xl p-3">
          <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-600">Overseas</div>
          <div className="mt-1 text-2xl font-black text-emerald-900">{overseas}/{maxOverseas}</div>
        </div>
        <div className="cp-glass rounded-2xl p-3">
          <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-600">Need</div>
          <div className="mt-1 text-2xl font-black text-emerald-900">{needPlayers}</div>
        </div>
      </div>

      {rtmCase && (
        <div className="mt-4 rounded-3xl bg-amber-50 p-4 text-amber-950 shadow-lg cp-fade">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <Eyebrow>RTM decision</Eyebrow>
              <div className="mt-1 text-xl font-black">
                {teamById(rtmCase.prevId).short} RTM for {rtmCase.player.name}
              </div>
              <div className="mt-1 text-sm font-semibold text-amber-800">
                Last bid: {teamById(rtmCase.bidderId).short} at {money(rtmCase.amount)} · RTM left: {teams[rtmCase.prevId]?.rtm || 0}
              </div>
            </div>
            {rtmCase.phase === "askPrev" && rtmCase.prevId === teamMeta.id && (
              <div className="flex gap-2">
                <button onClick={() => askFinalPrice(rtmCase)} className="cp-btn rounded-2xl bg-emerald-600 px-4 py-2 text-sm font-extrabold text-white">Use RTM</button>
                <button onClick={() => settleRtm(rtmCase, false, rtmCase.amount)} className="cp-btn rounded-2xl bg-white px-4 py-2 text-sm font-extrabold text-amber-800">No RTM</button>
              </div>
              )}
              {rtmCase.phase === "finalPrice" && rtmCase.bidderId === teamMeta.id && (
                <div className="min-w-56">
                  <div className="text-xs font-bold text-amber-800">Set final price for {teamById(rtmCase.prevId).short}</div>
                  <div className="mt-2 flex items-center gap-2">
                    <button onClick={() => setRtmFinalPrice((v) => Math.max(rtmCase.amount, previousAuctionBid(v)))} className="cp-btn rounded-xl bg-white px-3 py-2 text-sm font-black text-amber-800">-</button>
                    <div className="min-w-20 rounded-xl bg-white px-3 py-2 text-center text-sm font-black">{money(rtmFinalPrice)}</div>
                    <button onClick={() => setRtmFinalPrice((v) => Math.min(userTeam.purse, nextAuctionBid(v)))} className="cp-btn rounded-xl bg-white px-3 py-2 text-sm font-black text-amber-800">+</button>
                  </div>
                  <button onClick={() => continueRtmAfterFinalPrice(rtmCase, rtmFinalPrice)} className="cp-btn mt-2 w-full rounded-2xl bg-emerald-600 py-2 text-sm font-extrabold text-white">Submit final price</button>
                </div>
              )}
            {rtmCase.phase === "matchFinal" && rtmCase.prevId === teamMeta.id && (
              <div className="flex flex-col gap-2">
                <div className="text-sm font-bold text-amber-800">{teamById(rtmCase.bidderId).short} final price: {money(rtmCase.finalAmount)}</div>
                <div className="flex gap-2">
                  <button disabled={!canTeamBuy(userTeam, rtmCase.player, rtmCase.finalAmount)} onClick={() => settleRtm(rtmCase, true, rtmCase.finalAmount)} className={`cp-btn rounded-2xl px-4 py-2 text-sm font-extrabold text-white ${canTeamBuy(userTeam, rtmCase.player, rtmCase.finalAmount) ? "bg-emerald-600" : "bg-emerald-300"}`}>Match with RTM</button>
                  <button onClick={() => settleRtm(rtmCase, false, rtmCase.finalAmount)} className="cp-btn rounded-2xl bg-white px-4 py-2 text-sm font-extrabold text-amber-800">Let him go</button>
                </div>
              </div>
            )}
            {rtmCase.prevId !== teamMeta.id && rtmCase.bidderId !== teamMeta.id && (
              <div className="rounded-2xl bg-white/70 px-4 py-2 text-sm font-bold text-amber-800">AI teams are resolving RTM...</div>
            )}
          </div>
        </div>
      )}

      <div className="mt-4 grid gap-4 md:grid-cols-[1.1fr_.9fr]">
        <div className="cp-glass rounded-3xl p-5">
          {!done && player ? (
            <>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Eyebrow>{currentSet.label} · Lot {lotIdx + 1} of {currentPlayers.length}</Eyebrow>
                  <PlayerName name={player.name} ov={player.ov} size="lg" className="mt-1 text-3xl font-black text-emerald-900" />
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <RolePill role={player.role} />
                    <span className="rounded-full bg-white/55 px-2 py-1 text-[11px] font-bold text-emerald-700">{player.capped ? "Capped" : "Uncapped"}</span>
                    <span className="rounded-full bg-white/55 px-2 py-1 text-[11px] font-bold text-emerald-700">Base {money(player.base)}</span>
                    <span className="rounded-full bg-white/55 px-2 py-1 text-[11px] font-bold text-emerald-700">2026 guide {money(player.guide)}</span>
                  </div>
                </div>
                <div className={`rounded-2xl px-4 py-3 text-center ${userLeading ? "bg-emerald-600 text-white" : "bg-white/60 text-emerald-900"}`}>
                  <div className="text-[10px] font-bold uppercase tracking-[0.16em] opacity-75">Current bid</div>
                  <div className="text-2xl font-black">{money(currentBid)}</div>
                  <div className="text-[11px] font-bold">{leadTeam ? leadTeam.short : "Base price"}</div>
                  {highest && (
                    <div className="mt-1 text-xs font-black">
                      {premiumBidActive ? "Bidding..." : countdown != null ? `${countdown}s` : ""}
                    </div>
                  )}
                </div>
              </div>
              {bidTrail.length > 0 && (
                <div className="mt-3 rounded-2xl bg-white/45 p-2.5">
                  <div className="mb-1 flex items-center justify-between text-[10px] font-black uppercase tracking-[0.16em] text-emerald-600">
                    <span>Bid trail</span>
                    <span>{bidTrail.length}</span>
                  </div>
                  <div className="flex max-h-24 flex-wrap gap-1 overflow-y-auto pr-1">
                    {bidTrail.map((item, i) => {
                      const t = teamById(item.teamId);
                      return (
                        <span key={`${item.teamId}-${item.amount}-${i}`} className={`rounded-full px-2 py-0.5 text-[10px] font-black ${item.teamId === teamMeta.id ? "bg-emerald-600 text-white" : "bg-white/75 text-emerald-800"}`}>
                          {t?.short || "Team"} {money(item.amount)}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}
              {!canBuyPlayer && (
                <div className="mt-4 rounded-2xl bg-rose-50 p-3 text-sm font-bold text-rose-700">
                  {slotsLeft <= 0 ? "Squad is full." : player.ov && overseas >= maxOverseas ? "Overseas cap reached." : "Not enough purse for this bid."}
                </div>
              )}
              <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                <button disabled={!!rtmCase || aiOnlyLot || !canBuyPlayer || userLeading} onClick={bidNow} className={`cp-btn rounded-2xl py-3 text-sm font-extrabold text-white ${!rtmCase && !aiOnlyLot && canBuyPlayer && !userLeading ? "bg-emerald-600 shadow-lg" : "bg-emerald-300"}`}>Bid {money(nextBid)}</button>
                <button disabled={!!rtmCase || aiOnlyLot} onClick={pass} className={`cp-glass cp-btn rounded-2xl py-3 text-sm font-extrabold text-emerald-800 ${rtmCase || aiOnlyLot ? "opacity-50" : ""}`}>{aiOnlyLot ? "AI bidding" : highest ? "Pass" : "No bid"}</button>
                <button disabled={!!rtmCase} onClick={skipSet} className={`cp-glass cp-btn rounded-2xl py-3 text-sm font-extrabold text-emerald-800 ${rtmCase ? "opacity-50" : ""}`}>Skip set</button>
              </div>
            </>
          ) : settlingAuction ? (
            <div className="py-8 text-center">
              <Eyebrow>Final settlement</Eyebrow>
              <div className="mt-2 text-3xl font-black text-emerald-900">Balancing all squads</div>
              <p className="mx-auto mt-2 max-w-md text-sm font-semibold text-emerald-700">
                Adding final signings so every team ends with {finalMinSquad}-{maxSquad} players and less than {money(AUCTION_FINAL_PURSE_LIMIT)} purse.
              </p>
            </div>
          ) : done ? (
            <div className="py-8 text-center">
              <Eyebrow>Auction complete</Eyebrow>
              <div className="mt-2 text-3xl font-black text-emerald-900">{teamMeta.short} squad locked</div>
              <p className="mx-auto mt-2 max-w-md text-sm font-semibold text-emerald-700">You finished with {squad.length} players, {money(userTeam.purse)} purse left and {overseas} overseas players.</p>
              <div className="mx-auto mt-5 grid max-w-md gap-2 sm:grid-cols-2">
                <button onClick={() => onTournament(teams)} className="cp-btn rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 px-5 py-3 text-sm font-extrabold text-white shadow-lg">Play tournament with auction squads</button>
                <button onClick={onHome} className="cp-btn rounded-2xl bg-white/70 px-5 py-3 text-sm font-extrabold text-emerald-800 shadow">Back to main menu</button>
              </div>
            </div>
          ) : (
            <div className="py-8 text-center">
              <Eyebrow>Squad not complete</Eyebrow>
              <div className="mt-2 text-3xl font-black text-emerald-900">Need {needPlayers} more player{needPlayers === 1 ? "" : "s"}</div>
              <p className="mx-auto mt-2 max-w-md text-sm font-semibold text-emerald-700">
                Auction squads must have at least {minSquad} players during bidding, then final settlement will finish every team at {finalMinSquad}-{maxSquad}.
              </p>
              <div className="mx-auto mt-5 grid max-w-md gap-2 sm:grid-cols-2">
                <button disabled={!unsold.length} onClick={() => { resetLot(); setUnsoldRound(true); setLotIdx(0); }} className={`cp-glass cp-btn rounded-2xl py-3 text-sm font-extrabold text-emerald-800 ${unsold.length ? "" : "opacity-45"}`}>Replay unsold list</button>
                <button onClick={fillUserToMinimum} className="cp-btn rounded-2xl bg-emerald-600 py-3 text-sm font-extrabold text-white shadow-lg">Auto-fill to {finalMinSquad}</button>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="cp-glass rounded-3xl p-4">
            <div className="flex items-center justify-between border-b border-white/50 pb-2">
              <span className="text-sm font-extrabold text-emerald-900">Your squad</span>
              <span className="text-xs font-bold text-emerald-600">{slotsLeft} slots left</span>
            </div>
            <div className="mt-2 max-h-64 space-y-1.5 overflow-auto pr-1">
              {squad.map((p, i) => (
                <div key={`${p.name}-${i}`} className="flex items-center justify-between rounded-xl bg-white/45 px-2.5 py-1.5">
                  <PlayerName name={p.name} ov={p.ov} size="sm" className="text-sm font-bold text-emerald-900" />
                  <span className="text-[11px] font-bold text-emerald-600">{p.retained ? "Retained" : money(p.price)}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="cp-glass rounded-3xl p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-extrabold text-emerald-900">Team finances</span>
              <select value={selectedTeamId} onChange={(e) => setSelectedTeamId(e.target.value)} className="rounded-xl bg-white/70 px-2 py-1 text-xs font-bold text-emerald-800">
                {TEAMS.map((t) => <option key={t.id} value={t.id}>{t.short}</option>)}
              </select>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-2 text-center">
              <div className="rounded-xl bg-white/45 p-2"><div className="text-[9px] font-bold uppercase text-emerald-600">Left</div><div className="text-sm font-black text-emerald-900">{money(selectedTeam.purse)}</div></div>
              <div className="rounded-xl bg-white/45 p-2"><div className="text-[9px] font-bold uppercase text-emerald-600">Auction</div><div className="text-sm font-black text-emerald-900">{money(selectedTeam.auctionSpent)}</div></div>
              <div className="rounded-xl bg-white/45 p-2"><div className="text-[9px] font-bold uppercase text-emerald-600">Squad</div><div className="text-sm font-black text-emerald-900">{selectedTeam.retained.length + selectedTeam.bought.length}/{maxSquad}</div></div>
              <div className="rounded-xl bg-white/45 p-2"><div className="text-[9px] font-bold uppercase text-emerald-600">RTM</div><div className="text-sm font-black text-emerald-900">{selectedTeam.rtm || 0}</div></div>
            </div>
            <div className="mt-3 max-h-44 space-y-1.5 overflow-auto pr-1">
              <div className="text-[10px] font-black uppercase tracking-[0.16em] text-emerald-600">Retained</div>
              {selectedTeam.retained.map((p) => <div key={`r-${p.name}`} className="flex items-center justify-between rounded-xl bg-white/45 px-2 py-1 text-xs font-bold text-emerald-800"><PlayerName name={p.name} ov={p.ov} size="sm" /><span>{money(p.price)}</span></div>)}
              <div className="pt-1 text-[10px] font-black uppercase tracking-[0.16em] text-emerald-600">Bought</div>
              {selectedTeam.bought.length ? selectedTeam.bought.map((p) => <div key={`b-${p.name}`} className="flex items-center justify-between rounded-xl bg-white/45 px-2 py-1 text-xs font-bold text-emerald-800"><PlayerName name={p.name} ov={p.ov} size="sm" /><span>{money(p.price)}</span></div>) : <div className="rounded-xl bg-white/45 px-2 py-1 text-xs font-semibold text-emerald-600">No buys yet.</div>}
            </div>
          </div>
          <div className="cp-glass rounded-3xl p-4">
            <div className="flex items-center justify-between border-b border-white/50 pb-2">
              <span className="text-sm font-extrabold text-emerald-900">Auction activity</span>
              <span className="text-xs font-bold text-emerald-600">{auctionEvents.length} updates</span>
            </div>
            <div className="mt-2 max-h-56 space-y-1.5 overflow-auto pr-1">
              {auctionEvents.length ? auctionEvents.map((event) => {
                const isSold = event.type === "sold";
                const isBid = event.type === "bid";
                const badge = isSold ? "SOLD" : isBid ? "BID" : "UNSOLD";
                const badgeClass = isSold ? "bg-emerald-600 text-white" : isBid ? "bg-sky-100 text-sky-800" : "bg-rose-100 text-rose-700";
                const text = isSold
                  ? `${event.teamShort} bought ${event.playerName}`
                  : isBid
                    ? `${event.teamShort} bid for ${event.playerName}`
                    : `${event.playerName} moved to unsold`;
                return (
                  <div key={event.id} className="rounded-xl bg-white/45 px-2.5 py-2 text-xs font-bold text-emerald-800">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`rounded-full px-2 py-0.5 text-[9px] font-black ${badgeClass}`}>{badge}</span>
                      {event.amount != null && <span className="text-[11px] font-black text-emerald-900">{money(event.amount)}</span>}
                    </div>
                    <div className="mt-1 leading-snug">{text}</div>
                  </div>
                );
              }) : (
                <div className="rounded-xl bg-white/45 px-2.5 py-2 text-xs font-semibold text-emerald-600">Bid and sold updates will appear here.</div>
              )}
            </div>
          </div>
          <div className="cp-glass rounded-3xl p-4">
            <div className="text-sm font-extrabold text-emerald-900">Room log</div>
            <div className="mt-2 space-y-1.5">
              {log.map((line, i) => <div key={i} className="rounded-xl bg-white/45 px-2.5 py-1.5 text-xs font-semibold text-emerald-700">{line}</div>)}
            </div>
          </div>
        </div>
      </div>
      {showAuctionLists && <AuctionListsModal sets={visibleAuctionSets} onClose={() => setShowAuctionLists(false)} />}
      {showAutoWishlist && (
        <AutoAuctionWishlistModal
          sets={remainingAuctionSets()}
          onClose={() => setShowAutoWishlist(false)}
          onStart={(names) => autoPlayAuction(names)}
        />
      )}
    </Shell>
  );
}

function AuctionListsModal({ sets, onClose }) {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-emerald-950/55 p-4" onClick={onClose}>
      <div className="cp-glass mx-auto my-6 w-full max-w-3xl rounded-3xl p-5 cp-fade" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-600">Auction lists</div>
            <div className="text-2xl font-black text-emerald-950">Player sets</div>
          </div>
          <button onClick={onClose} className="cp-btn rounded-full bg-white/60 p-1.5" aria-label="Close auction lists"><X className="h-4 w-4 text-emerald-800" /></button>
        </div>
        <div className="mt-4 space-y-3">
          {sets.map((set) => (
            <div key={set.label} className="rounded-2xl bg-white/45 p-3">
              <div className="flex items-center justify-between gap-2">
                <div className="text-sm font-black text-emerald-900">{set.label}</div>
                <div className="rounded-full bg-white/70 px-2 py-1 text-[10px] font-black uppercase tracking-wider text-emerald-600">{set.players.length} players</div>
              </div>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {set.players.map((p) => (
                  <div key={`${set.label}-${p.name}`} className="flex items-center justify-between gap-2 rounded-xl bg-white/55 px-2.5 py-2">
                    <span className="min-w-0">
                      <PlayerName name={p.name} ov={p.ov} size="sm" className="text-sm font-bold text-emerald-900" />
                      <span className="mt-0.5 block text-[10px] font-bold text-emerald-600">Base {money(p.base)} · Guide {money(p.guide)}</span>
                    </span>
                    <RolePill role={p.role} />
                  </div>
                ))}
              </div>
            </div>
          ))}
          {!sets.length && <div className="rounded-2xl bg-white/55 p-4 text-sm font-bold text-emerald-700">No auction lists available.</div>}
        </div>
      </div>
    </div>
  );
}

function AutoAuctionWishlistModal({ sets, onClose, onStart }) {
  const [picked, setPicked] = useState([]);
  const players = useMemo(() => {
    const seen = new Set();
    return sets.flatMap((set) => set.players.map((p) => ({ ...p, setLabel: set.label }))).filter((p) => {
      const key = playerKey(p.name);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [sets]);
  const toggle = (p) => {
    if (picked.includes(p.name)) setPicked(picked.filter((name) => name !== p.name));
    else if (picked.length < 5) setPicked([...picked, p.name]);
  };
  const ok = picked.length === 5;
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-emerald-950/55 p-4 pb-32" onClick={onClose}>
      <div className="cp-glass mx-auto mb-28 mt-6 w-full max-w-3xl rounded-3xl p-5 cp-fade" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-600">Auto auction wishlist</div>
            <div className="text-2xl font-black text-emerald-950">Pick 5 target players</div>
          </div>
          <button onClick={onClose} className="cp-btn rounded-full bg-white/60 p-1.5" aria-label="Close wishlist"><X className="h-4 w-4 text-emerald-800" /></button>
        </div>
        <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-bold">
          <span className={`rounded-full px-3 py-1 ${ok ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>{picked.length}/5 selected</span>
          {picked.map((name) => <span key={name} className="rounded-full bg-white/65 px-3 py-1 text-emerald-700">{name}</span>)}
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {players.map((p) => {
            const selected = picked.includes(p.name);
            const disabled = !selected && picked.length >= 5;
            return (
              <button key={p.name} disabled={disabled} onClick={() => toggle(p)}
                className={`cp-btn flex items-center justify-between gap-2 rounded-2xl px-3 py-2 text-left disabled:opacity-45 ${selected ? "bg-emerald-500 text-white shadow" : "bg-white/60 text-emerald-900"}`}>
                <span className="flex min-w-0 items-center gap-2">
                  {selected ? <Check className="h-4 w-4 shrink-0" /> : <span className="h-4 w-4 shrink-0" />}
                  <span className="min-w-0">
                    <PlayerName name={p.name} ov={p.ov} size="sm" className="text-sm font-bold" />
                    <span className={`mt-0.5 block text-[10px] font-bold ${selected ? "text-emerald-50" : "text-emerald-600"}`}>{p.setLabel} · Base {money(p.base)}</span>
                  </span>
                </span>
                <RolePill role={p.role} />
              </button>
            );
          })}
        </div>
      </div>
      <div className="fixed bottom-0 left-0 right-0 z-[60] border-t border-white/70 bg-emerald-50/95 px-4 pt-3 shadow-[0_-12px_30px_rgba(31,80,40,0.18)] backdrop-blur-xl" style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 0.75rem)" }} onClick={(e) => e.stopPropagation()}>
        <div className="mx-auto max-w-3xl">
          {!ok && <div className="mb-2 truncate text-xs font-bold text-rose-700">Pick exactly 5 wishlist players to start auto auction.</div>}
          <button disabled={!ok} onClick={() => onStart(picked)} className={`cp-btn w-full rounded-2xl py-3 text-base font-extrabold text-white ${ok ? "bg-gradient-to-r from-emerald-500 to-green-600 shadow-lg" : "bg-emerald-300"}`}>
            Start auto auction
          </button>
        </div>
      </div>
    </div>
  );
}

function AuctionRetention({ type, teamMeta, onBack, onHome, onTournament }) {
  const rules = AUCTION_RULES[type];
  const [retained, setRetained] = useState(() => type === "mini" ? teamMeta.squad.map((p) => p.name) : []);
  const [confirmed, setConfirmed] = useState(false);
  const [roomOpen, setRoomOpen] = useState(false);
  const [otherTeamsNoRetentions, setOtherTeamsNoRetentions] = useState(false);
  const selectedPlayers = teamMeta.squad.filter((p) => retained.includes(p.name));
  const releasedPlayers = teamMeta.squad.filter((p) => !retained.includes(p.name));
  const overseas = selectedPlayers.filter((p) => p.ov).length;
  const cost = type === "mega" ? megaRetentionCost(selectedPlayers.length) : selectedPlayers.reduce((s, p) => s + miniPlayerPrice(p), 0);
  const purseLeft = Math.max(0, rules.purse - cost);
  const overspend = Math.max(0, cost - rules.purse);
  const rtm = type === "mega" ? Math.max(0, rules.rtmBase - selectedPlayers.length) : null;
  const openSlots = Math.max(0, rules.maxSquad - selectedPlayers.length);
  const needPlayers = Math.max(0, rules.minSquad - selectedPlayers.length);
  const invalid = type === "mega"
    ? selectedPlayers.length > rules.maxRetain
    : selectedPlayers.length > rules.maxRetain || overseas > rules.maxOverseas || overspend > 0;
  const toggle = (p) => {
    if (confirmed) return;
    if (retained.includes(p.name)) setRetained(retained.filter((n) => n !== p.name));
    else if (type !== "mega" || retained.length < rules.maxRetain) setRetained([...retained, p.name]);
  };
  const autoPick = () => {
    const count = type === "mega" ? rules.maxRetain : Math.min(rules.minSquad, teamMeta.squad.length);
    setRetained([...teamMeta.squad].sort((a, b) => impact(b) - impact(a)).slice(0, count).map((p) => p.name));
    setConfirmed(false);
    setRoomOpen(false);
  };

  if (roomOpen) {
    return <AuctionRoom type={type} teamMeta={teamMeta} retainedPlayers={selectedPlayers} startingPurse={purseLeft} otherTeamsNoRetentions={otherTeamsNoRetentions} onBack={() => setRoomOpen(false)} onHome={onHome} onTournament={onTournament} />;
  }

  return (
    <Shell>
      <div className="flex items-center gap-3 cp-fade">
        <button onClick={confirmed ? onHome : onBack} className="cp-glass cp-btn rounded-xl p-2"><ArrowLeft className="h-5 w-5 text-emerald-800" /></button>
        <Badge team={teamMeta} />
        <div>
          <Eyebrow>{rules.name}</Eyebrow>
          <div className="text-xl font-extrabold text-emerald-900">{teamMeta.name} retentions</div>
        </div>
        {!confirmed && <button onClick={autoPick} className="cp-glass cp-btn ml-auto rounded-xl px-3 py-2 text-xs font-bold text-emerald-800">Auto-retain</button>}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-4">
        <div className="cp-glass rounded-2xl p-3">
          <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-600">Purse left</div>
          <div className="mt-1 text-2xl font-black text-emerald-900">{money(purseLeft)}</div>
        </div>
        <div className="cp-glass rounded-2xl p-3">
          <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-600">Retention cost</div>
          <div className="mt-1 text-2xl font-black text-emerald-900">{money(cost)}</div>
        </div>
        <div className="cp-glass rounded-2xl p-3">
          <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-600">{type === "mega" ? "RTM cards" : "Open slots"}</div>
          <div className="mt-1 text-2xl font-black text-emerald-900">{type === "mega" ? rtm : openSlots}</div>
        </div>
        <div className="cp-glass rounded-2xl p-3">
          <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-600">Retained</div>
          <div className="mt-1 text-2xl font-black text-emerald-900">{selectedPlayers.length}{type === "mega" ? `/${rules.maxRetain}` : `/${rules.maxSquad}`}</div>
        </div>
      </div>

      {type === "mega" ? (
        <div className="mt-3 rounded-2xl bg-white/60 p-3 text-xs font-semibold text-emerald-800">
          Mega auction squad check: retain up to {rules.maxRetain}, bid until at least {rules.minSquad}, then final settlement finishes every squad at {AUCTION_FINAL_MIN_SQUAD}-{rules.maxSquad}. Unused retention slots become RTM cards.
        </div>
      ) : (
        <div className={`mt-3 rounded-2xl p-3 text-xs font-semibold ${invalid ? "bg-rose-50 text-rose-700" : "bg-white/60 text-emerald-800"}`}>
          Mini auction squad check: keep or buy until at least {rules.minSquad}, then final settlement finishes every squad at {AUCTION_FINAL_MIN_SQUAD}-{rules.maxSquad}, with max {rules.maxOverseas} overseas. Current retained overseas: {overseas}/{rules.maxOverseas}. {needPlayers > 0 ? `Need ${needPlayers} more player${needPlayers === 1 ? "" : "s"} at auction.` : "Squad size is already auction-ready."}
        </div>
      )}
      {overspend > 0 && <div className="mt-3 rounded-2xl bg-rose-50 p-3 text-sm font-bold text-rose-700">Release players worth at least {money(overspend)} to get under the purse.</div>}

      <button
        type="button"
        disabled={confirmed}
        onClick={() => setOtherTeamsNoRetentions((v) => !v)}
        className={`cp-glass cp-btn mt-3 flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left ${confirmed ? "opacity-70" : ""}`}
      >
        <span>
          <span className="block text-sm font-black text-slate-900">Other teams 0 retentions</span>
        </span>
        <span className={`ml-3 flex h-7 w-12 shrink-0 items-center rounded-full p-1 ${otherTeamsNoRetentions ? "bg-emerald-600" : "bg-white/70"}`}>
          <span className={`h-5 w-5 rounded-full bg-white shadow transition-transform ${otherTeamsNoRetentions ? "translate-x-5" : ""}`} />
        </span>
      </button>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div>
          <Eyebrow>Squad — tap to retain/release</Eyebrow>
          <div className="mt-2 grid gap-2">
            {teamMeta.squad.map((p) => {
              const keep = retained.includes(p.name);
              const lockedOut = type === "mega" && !keep && retained.length >= rules.maxRetain;
              return (
                <button key={p.name} disabled={confirmed || lockedOut} onClick={() => toggle(p)}
                  className={`cp-btn flex items-center justify-between rounded-2xl px-3 py-2 text-left ${keep ? "bg-emerald-500/90 text-white shadow" : "cp-glass"} ${lockedOut ? "opacity-45" : ""}`}>
                  <span className="flex items-center gap-2">
                    {keep ? <Check className="h-4 w-4" /> : <X className="h-4 w-4 text-emerald-400" />}
                    <span>
                      <PlayerName name={p.name} ov={p.ov} size="sm" className="text-sm font-bold leading-tight" />
                      <span className={`text-[10px] ${keep ? "text-emerald-50" : "text-emerald-600"}`}>{p.role} · Bat {p.bat} · Bowl {p.bowl}{type === "mini" ? ` · ${money(miniPlayerPrice(p))}` : ""}</span>
                    </span>
                  </span>
                  {!keep && <RolePill role={p.role} />}
                </button>
              );
            })}
          </div>
        </div>
        <div>
          <Eyebrow>Auction board</Eyebrow>
          <div className="mt-2 cp-glass rounded-2xl p-4">
            <div className="flex items-center justify-between border-b border-white/50 pb-2">
              <span className="text-sm font-extrabold text-emerald-900">Retained players</span>
              <span className="text-xs font-bold text-emerald-600">{selectedPlayers.length}</span>
            </div>
            <div className="mt-2 max-h-64 space-y-1.5 overflow-auto pr-1">
              {selectedPlayers.map((p, i) => (
                <div key={p.name} className="flex items-center justify-between rounded-xl bg-white/45 px-2.5 py-1.5">
                  <span className="flex items-center gap-2 text-sm font-bold text-emerald-900"><span className="w-4 text-right text-xs text-emerald-500">{i + 1}.</span><PlayerName name={p.name} ov={p.ov} size="sm" /></span>
                  <span className="text-[11px] font-bold text-emerald-600">{type === "mega" ? money(AUCTION_RULES.mega.slabs[i] || 0) : money(miniPlayerPrice(p))}</span>
                </div>
              ))}
              {selectedPlayers.length === 0 && <div className="rounded-xl bg-white/45 p-3 text-sm font-semibold text-emerald-600">No retentions yet.</div>}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-white/50 pt-2">
              <span className="text-sm font-extrabold text-emerald-900">Released to auction</span>
              <span className="text-xs font-bold text-emerald-600">{releasedPlayers.length}</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {releasedPlayers.slice(0, 14).map((p) => <span key={p.name} className="rounded-full bg-white/55 px-2 py-1 text-[10px] font-bold text-emerald-700">{p.name}</span>)}
              {releasedPlayers.length > 14 && <span className="rounded-full bg-white/55 px-2 py-1 text-[10px] font-bold text-emerald-700">+{releasedPlayers.length - 14} more</span>}
            </div>
          </div>
          {confirmed ? (
            <div className="mt-3 rounded-2xl bg-emerald-600 p-4 text-white shadow-lg cp-fade">
              <div className="text-lg font-black">Retention list locked</div>
              <div className="mt-1 text-sm text-emerald-50">{teamMeta.short} enters the auction with {money(purseLeft)} and {type === "mega" ? `${rtm} RTM card${rtm === 1 ? "" : "s"}` : `${openSlots} open slot${openSlots === 1 ? "" : "s"}`}.</div>
              {otherTeamsNoRetentions && <div className="mt-1 text-xs font-bold text-emerald-50">Other teams: 0 retentions.</div>}
              <button onClick={() => setRoomOpen(true)} className="cp-btn mt-3 w-full rounded-2xl bg-white py-2.5 text-sm font-extrabold text-emerald-700">Go to auction room</button>
            </div>
          ) : (
            <button disabled={invalid} onClick={() => setConfirmed(true)}
              className={`cp-btn mt-3 w-full rounded-2xl py-3 text-base font-extrabold text-white ${invalid ? "bg-emerald-300" : "bg-gradient-to-r from-emerald-500 to-green-600 shadow-lg"}`}>
              Confirm retentions
            </button>
          )}
        </div>
      </div>
    </Shell>
  );
}

/* ====================== team selection =================================== */
function TeamSelect({ mode, onBack, onDone }) {
  const [step, setStep] = useState(0); // 0 = your team, 1 = opponent (single only)
  const [your, setYour] = useState(null);
  const title = step === 0 ? "Pick your team" : "Pick the opposition";
  const exclude = step === 1 ? your : null;
  const choose = (id) => {
    if (step === 0) { setYour(id); if (mode === "tournament" || mode === "auction") onDone(id, null); else setStep(1); }
    else onDone(your, id);
  };
  return (
    <Shell>
      <div className="flex items-center gap-3 cp-fade">
        <button onClick={() => (step === 1 ? setStep(0) : onBack())} className="cp-glass cp-btn rounded-xl p-2"><ArrowLeft className="h-5 w-5 text-emerald-800" /></button>
        <div>
          <Eyebrow>{mode === "tournament" ? "Tournament" : mode === "auction" ? "Auction" : "Single match"}</Eyebrow>
          <div className="text-2xl font-extrabold text-emerald-900">{title}</div>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {TEAMS.map((t) => (
          <button key={t.id} disabled={exclude === t.id} onClick={() => choose(t.id)}
            className={`cp-glass cp-btn rounded-2xl p-4 text-left ${exclude === t.id ? "opacity-30" : ""}`}>
            <Badge team={t} size="lg" />
            <div className="mt-2 text-sm font-bold leading-tight text-emerald-900">{t.name}</div>
            <div className="text-[11px] text-emerald-600">{t.squad.length} players</div>
          </button>
        ))}
      </div>
    </Shell>
  );
}

/* ====================== playing XI selection ============================= */
function XISelect({ teamMeta, squad, label, onConfirm, onBack, withSubs = false }) {
  const [picked, setPicked] = useState([]); // names in batting order
  const [subs, setSubs] = useState([]);
  const sel = (name) => picked.includes(name);
  const subSel = (name) => subs.includes(name);
  const players = squad;
  const [captain, setCaptain] = useState(null);
  const toggle = (p) => {
    if (sel(p.name)) { setPicked(picked.filter((n) => n !== p.name)); if (captain === p.name) setCaptain(null); }
    else if (picked.length < 11) {
      setPicked([...picked, p.name]);
      setSubs(subs.filter((n) => n !== p.name));
    }
  };
  const toggleSub = (p) => {
    if (sel(p.name)) return;
    if (subSel(p.name)) setSubs(subs.filter((n) => n !== p.name));
    else if (subs.length < 5) setSubs([...subs, p.name]);
  };
  const move = (i, dir) => {
    const j = i + dir; if (j < 0 || j >= picked.length) return;
    const a = [...picked]; const t = a[i]; a[i] = a[j]; a[j] = t; setPicked(a);
  };
  const auto = () => {
    const autoXi = autoPickXI(squad);
    const xi = autoXi.map((p) => p.name);
    setPicked(xi);
    setCaptain(xi[0] || null);
    setSubs(withSubs ? autoPickSubs(squad, autoXi).map((p) => p.name) : []);
  };
  const chosen = picked.map((n) => players.find((p) => p.name === n));
  const chosenSubs = subs.map((n) => players.find((p) => p.name === n)).filter(Boolean);
  const overseas = chosen.filter((p) => p && p.ov).length;
  const wk = chosen.some((p) => p && p.role === "WK");
  const bowlers = chosen.filter((p) => p && canBowl(p)).length;
  const errs = [];
  if (picked.length !== 11) errs.push(`Pick exactly 11 (${picked.length}/11)`);
  if (!wk && picked.length === 11) errs.push("Include at least 1 wicketkeeper");
  if (overseas > OVERSEAS_CAP) errs.push(`Max ${OVERSEAS_CAP} overseas (have ${overseas})`);
  if (bowlers < 5 && picked.length === 11) errs.push(`Need 5 bowling options (have ${bowlers})`);
  if (picked.length === 11 && !captain) errs.push("Select captain");
  if (withSubs && subs.length !== 5) errs.push(`Pick 5 substitutes (${subs.length}/5)`);
  const ok = errs.length === 0;
  return (
    <Shell>
        <div className="pb-36" style={{ paddingBottom: "calc(9rem + env(safe-area-inset-bottom))" }}>
          <div className="flex items-center gap-3 cp-fade">
            <button onClick={onBack} className="cp-glass cp-btn rounded-xl p-2"><ArrowLeft className="h-5 w-5 text-emerald-800" /></button>
            <Badge team={teamMeta} />
            <div>
              <Eyebrow>{label}</Eyebrow>
              <div className="text-xl font-extrabold text-emerald-900">{teamMeta.name} — Playing XI</div>
            </div>
            <button onClick={auto} className="cp-glass cp-btn ml-auto rounded-xl px-3 py-2 text-xs font-bold text-emerald-800">Auto-pick</button>
          </div>

          <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-bold">
            <span className="cp-glass rounded-full px-3 py-1">{picked.length}/11</span>
            <span className={`rounded-full px-3 py-1 ${overseas > OVERSEAS_CAP ? "bg-rose-100 text-rose-700" : "cp-glass"}`}>Overseas {overseas}/{OVERSEAS_CAP}</span>
            <span className={`rounded-full px-3 py-1 ${wk ? "cp-glass" : "bg-rose-100 text-rose-700"}`}>Keeper {wk ? "✓" : "—"}</span>
            <span className={`rounded-full px-3 py-1 ${bowlers >= 5 ? "cp-glass" : "bg-rose-100 text-rose-700"}`}>Bowlers {bowlers}/5</span>
            <span className={`rounded-full px-3 py-1 ${captain ? "bg-amber-100 text-amber-800" : "bg-rose-100 text-rose-700"}`}>Captain {captain || "—"}</span>
            {withSubs && <span className={`rounded-full px-3 py-1 ${subs.length === 5 ? "cp-glass" : "bg-rose-100 text-rose-700"}`}>Subs {subs.length}/5</span>}
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <Eyebrow>Squad — tap to select</Eyebrow>
              <div className="mt-2 grid gap-2 sm:grid-cols-2 md:grid-cols-1">
                {players.map((p) => (
                  <button key={p.name} onClick={() => toggle(p)}
                    className={`cp-btn flex items-center justify-between rounded-2xl px-3 py-2 text-left ${sel(p.name) ? "bg-emerald-500/90 text-white shadow" : "cp-glass"}`}>
                    <span className="flex items-center gap-2">
                      {sel(p.name) ? <Check className="h-4 w-4" /> : <span className="h-4 w-4" />}
                      <span>
                        <PlayerName name={p.name} ov={p.ov} size="sm" className="text-sm font-bold leading-tight" />
                        <span className={`text-[10px] ${sel(p.name) ? "text-emerald-50" : "text-emerald-600"}`}>Bat {p.bat} · Bowl {p.bowl}</span>
                      </span>
                    </span>
                    {!sel(p.name) && <RolePill role={p.role} />}
                  </button>
                ))}
              </div>
              {withSubs && (
                <div className="mt-4">
                  <Eyebrow>Substitutes — pick 5</Eyebrow>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2 md:grid-cols-1">
                    {players.map((p) => {
                      const inXi = sel(p.name);
                      const inSubs = subSel(p.name);
                      return (
                        <button key={`sub-${p.name}`} disabled={inXi} onClick={() => toggleSub(p)}
                          className={`cp-btn flex items-center justify-between rounded-2xl px-3 py-2 text-left ${inSubs ? "bg-emerald-500/90 text-white shadow" : inXi ? "bg-white/35 text-emerald-400 opacity-50" : "cp-glass"}`}>
                          <span className="flex items-center gap-2">
                            {inSubs ? <Check className="h-4 w-4" /> : <span className="h-4 w-4" />}
                            <span>
                              <PlayerName name={p.name} ov={p.ov} size="sm" className="text-sm font-bold leading-tight" />
                              <span className={`text-[10px] ${inSubs ? "text-emerald-50" : "text-emerald-600"}`}>{inXi ? "Already in XI" : `${p.role} · Bat ${p.bat} · Bowl ${p.bowl}`}</span>
                            </span>
                          </span>
                          {!inSubs && !inXi && <RolePill role={p.role} />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
            <div>
              <Eyebrow>Captain</Eyebrow>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {chosen.map((p) => p && (
                  <button key={`cap-${p.name}`} type="button" onClick={() => setCaptain(p.name)}
                    className={`cp-btn flex min-w-0 items-center justify-between gap-2 rounded-2xl px-3 py-2 text-left ${captain === p.name ? "bg-amber-400 text-amber-950 shadow" : "bg-white/60 text-emerald-900"}`}>
                    <span className="flex min-w-0 items-center gap-2">
                      <Crown className={`h-4 w-4 shrink-0 ${captain === p.name ? "text-amber-900" : "text-amber-500"}`} />
                      <span className="truncate text-sm font-black">{p.name}</span>
                    </span>
                    {captain === p.name && <Check className="h-4 w-4 shrink-0" />}
                  </button>
                ))}
                {picked.length === 0 && <div className="rounded-2xl bg-white/55 p-3 text-sm font-semibold text-emerald-600">Pick XI players first, then choose the captain.</div>}
              </div>

              <Eyebrow className="mt-4">Batting order — reorder</Eyebrow>
              <div className="mt-2 space-y-1.5">
                {chosen.map((p, i) => p && (
                  <div key={p.name} className="cp-glass flex items-center gap-2 rounded-2xl px-2.5 py-1.5">
                    <span className="w-5 text-center text-xs font-extrabold text-emerald-500 cp-tab">{i + 1}</span>
                    <button onClick={() => setCaptain(p.name)} title="Set captain">
                      <Crown className={`h-4 w-4 ${captain === p.name ? "text-amber-500" : "text-emerald-300"}`} />
                    </button>
                    <PlayerName name={p.name} ov={p.ov} size="sm" captain={captain === p.name} className="flex-1 text-sm font-semibold text-emerald-900" />
                    <RolePill role={p.role} />
                    <div className="flex flex-col">
                      <button onClick={() => move(i, -1)} className="text-emerald-500 hover:text-emerald-700"><ChevronUp className="h-3.5 w-3.5" /></button>
                      <button onClick={() => move(i, 1)} className="text-emerald-500 hover:text-emerald-700"><ChevronDown className="h-3.5 w-3.5" /></button>
                    </div>
                  </div>
                ))}
                {picked.length === 0 && <div className="cp-glass rounded-2xl p-4 text-sm text-emerald-600">No players selected yet. Tap names on the left, or use Auto-pick.</div>}
              </div>
            </div>
          </div>
        </div>

      <div
        className="fixed bottom-0 left-0 right-0 z-[80] border-t border-white/70 bg-emerald-50/90 px-4 pt-3 shadow-[0_-12px_30px_rgba(31,80,40,0.18)] backdrop-blur-xl"
        style={{ position: "fixed", left: 0, right: 0, bottom: 0, paddingBottom: "calc(env(safe-area-inset-bottom) + 0.75rem)" }}
      >
        <div className="mx-auto max-w-4xl">
          {!ok && <div className="mb-2 truncate text-xs font-bold text-rose-700">{errs.join(" · ")}</div>}
          <button disabled={!ok} onClick={() => onConfirm(chosen, captain, chosenSubs)}
            className={`cp-btn w-full rounded-2xl py-3 text-base font-extrabold text-white ${ok ? "bg-gradient-to-r from-emerald-500 to-green-600 shadow-lg" : "bg-emerald-300"}`}>
            {withSubs ? "Select XI, captain & substitutes" : "Select XI & captain"}
          </button>
        </div>
      </div>
    </Shell>
  );
}

/* ============================== toss ===================================== */
function Toss({ userMeta, oppMeta, onResult }) {
  const [phase, setPhase] = useState("call"); // call | flip | won | lost
  const [face, setFace] = useState(null);
  const [lostDecision, setLostDecision] = useState(null);
  const call = (c) => {
    setPhase("flip");
    setLostDecision(null);
    const result = Math.random() < 0.5 ? "heads" : "tails";
    setFace(result);
    setTimeout(() => {
      if (result === c) {
        setPhase("won");
        return;
      }
      const aiBowls = Math.random() < 0.55;
      const decision = aiBowls ? "bowl" : "bat";
      const battingFirstId = aiBowls ? userMeta.id : oppMeta.id;
      setLostDecision({
        battingFirstId,
        decision,
        text: `${oppMeta.short} won the toss and chose to ${decision} first.`,
        detail: aiBowls ? `You will bat first.` : `You will bowl first.`,
      });
      setPhase("lost");
    }, 1700);
  };
  const lost = () => {
    const decision = lostDecision || {
      battingFirstId: oppMeta.id,
      decision: "bat",
      text: `${oppMeta.short} won the toss and chose to bat first.`,
      detail: "You will bowl first.",
    };
    onResult(decision.battingFirstId, decision.text);
  };
  return (
    <Shell>
        <div className="flex min-h-[78vh] flex-col items-center justify-center text-center cp-fade">
          <Eyebrow>Toss</Eyebrow>
          <div className="mt-1 mb-6 flex items-center gap-3 text-lg font-bold text-emerald-900">
            <Badge team={userMeta} /> <span className="text-emerald-400">vs</span> <Badge team={oppMeta} />
          </div>
          <TossCoin phase={phase} face={face} />

        {phase === "call" && (
          <div className="flex gap-3">
            <button onClick={() => call("heads")} className="cp-glass cp-btn rounded-2xl px-8 py-3 text-lg font-extrabold text-emerald-900">Heads</button>
            <button onClick={() => call("tails")} className="cp-glass cp-btn rounded-2xl px-8 py-3 text-lg font-extrabold text-emerald-900">Tails</button>
          </div>
        )}
        {phase === "flip" && <div className="text-emerald-600">Flipping…</div>}
        {phase === "won" && (
          <div className="cp-fade">
            <div className="mb-3 text-lg font-extrabold text-emerald-700">You won the toss! 🎉</div>
            <div className="flex gap-3">
              <button onClick={() => onResult(userMeta.id, "You won the toss & chose to bat first")} className="cp-btn rounded-2xl bg-emerald-600 px-7 py-3 text-base font-extrabold text-white shadow-lg">Bat first</button>
              <button onClick={() => onResult(oppMeta.id, "You won the toss & chose to bowl first")} className="cp-btn rounded-2xl bg-sky-600 px-7 py-3 text-base font-extrabold text-white shadow-lg">Bowl first</button>
            </div>
          </div>
        )}
        {phase === "lost" && (
          <div className="cp-fade">
            <div className="text-lg font-bold text-emerald-700">You lost the toss.</div>
            {lostDecision && (
              <div className="my-3 rounded-2xl bg-white/65 px-4 py-3 text-emerald-900">
                <div className="text-base font-black">{lostDecision.text}</div>
                <div className="mt-1 text-sm font-bold text-emerald-600">{lostDecision.detail}</div>
              </div>
            )}
            <button onClick={lost} className="cp-btn rounded-2xl bg-emerald-600 px-7 py-3 text-base font-extrabold text-white shadow-lg">Continue</button>
          </div>
        )}
      </div>
    </Shell>
  );
}

/* ====================== field setup widget =============================== */
const FIELD_TEXTURE_URL = "https://thumbs.dreamstime.com/b/cricket-field-icon-top-view-pitch-ground-vector-321486950.jpg";
const FIELD_ANGLES = [25, 60, 100, 140, 175, 215, 255, 300, 335];
const FIELD_SPOTS = [
  "Third man", "Deep point", "Deep cover", "Long-off", "Long-on",
  "Deep mid-wicket", "Deep square", "Fine leg", "Deep extra",
];
const FIELD_LAYOUTS = [
  { id: "pp-newball", label: "New-ball swing", phase: "powerplay", out: [0, 7] },
  { id: "pp-ring", label: "Ring squeeze", phase: "powerplay", out: [0] },
  { id: "pp-boundary", label: "PP boundary", phase: "powerplay", out: [0, 5] },
  { id: "pp-offside", label: "Off-side start", phase: "powerplay", out: [0, 2] },
  { id: "pp-legtrap", label: "Leg trap", phase: "powerplay", out: [6, 7] },
  { id: "pp-cover", label: "Cover wall", phase: "powerplay", out: [2] },
  { id: "pp-midwicket", label: "Mid-wicket save", phase: "powerplay", out: [5] },
  { id: "pp-fine", label: "Fine-leg guard", phase: "powerplay", out: [7] },
  { id: "pp-straight", label: "Straight shield", phase: "powerplay", out: [3, 4] },
  { id: "pp-point", label: "Point patrol", phase: "powerplay", out: [1] },
  { id: "pp-shortside-off", label: "Short off side", phase: "powerplay", out: [0, 8] },
  { id: "pp-shortside-leg", label: "Short leg side", phase: "powerplay", out: [5, 6] },
  { id: "normal-balanced", label: "Balanced T20", phase: "normal", out: [0, 2, 4, 5, 7] },
  { id: "normal-spin", label: "Spin choke", phase: "normal", out: [1, 3, 4, 5, 6] },
  { id: "normal-offside", label: "Off-side trap", phase: "normal", out: [0, 1, 2, 3, 7] },
  { id: "normal-death", label: "Death rope", phase: "normal", out: [0, 3, 4, 5, 7] },
  { id: "normal-pace", label: "Pace hard length", phase: "normal", out: [0, 2, 5, 6, 7] },
  { id: "normal-spin-leg", label: "Leg-side spin", phase: "normal", out: [3, 4, 5, 6, 7] },
  { id: "normal-spin-off", label: "Off-side spin", phase: "normal", out: [0, 1, 2, 3, 4] },
  { id: "normal-yorker", label: "Yorker plan", phase: "normal", out: [0, 3, 4, 6, 7] },
  { id: "normal-shortball", label: "Short-ball plan", phase: "normal", out: [0, 1, 5, 6, 7] },
  { id: "normal-slog", label: "Slog sweep cover", phase: "normal", out: [1, 3, 4, 5, 6] },
  { id: "normal-straight", label: "Straight hit cover", phase: "normal", out: [2, 3, 4, 5, 7] },
  { id: "normal-chase", label: "Single squeeze", phase: "normal", out: [0, 2, 4, 6] },
];
const FIELD_GEOM = { cx: 160, cy: 160, R: 150, inner: 108, inR: 78, outR: 132 };
const fieldPointFor = (angle, radius) => {
  const a = (angle * Math.PI) / 180;
  return { x: FIELD_GEOM.cx + radius * Math.cos(a), y: FIELD_GEOM.cy + radius * Math.sin(a) };
};
const fieldSpotsFromArray = (arr = []) => FIELD_ANGLES.map((angle, i) => fieldPointFor(angle, arr[i] ? FIELD_GEOM.outR : FIELD_GEOM.inR));
const fieldArrayFromSpots = (spots = []) => FIELD_ANGLES.map((_, i) => {
  const p = spots[i];
  if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.y)) return false;
  return Math.hypot(p.x - FIELD_GEOM.cx, p.y - FIELD_GEOM.cy) > FIELD_GEOM.inner;
});
const clampFieldPoint = (point, fallback) => {
  const dx = point.x - FIELD_GEOM.cx;
  const dy = point.y - FIELD_GEOM.cy;
  const dist = Math.hypot(dx, dy);
  if (!Number.isFinite(dist) || dist < 18) return fallback;
  const max = FIELD_GEOM.R - 9;
  if (dist <= max) return { x: point.x, y: point.y };
  const ratio = max / dist;
  return { x: FIELD_GEOM.cx + dx * ratio, y: FIELD_GEOM.cy + dy * ratio };
};
const movePointToRadius = (point, radius, fallbackAngle = 0) => {
  const dx = point.x - FIELD_GEOM.cx;
  const dy = point.y - FIELD_GEOM.cy;
  const angle = Math.atan2(dy, dx);
  const useAngle = Number.isFinite(angle) ? angle : (fallbackAngle * Math.PI) / 180;
  return { x: FIELD_GEOM.cx + radius * Math.cos(useAngle), y: FIELD_GEOM.cy + radius * Math.sin(useAngle) };
};
const sanitizeFieldSpots = (spots, fallbackArr, cap = 5) => {
  const fallback = fieldSpotsFromArray(fallbackArr);
  let outside = 0;
  return FIELD_ANGLES.map((angle, i) => {
    const raw = spots?.[i];
    const base = raw && Number.isFinite(raw.x) && Number.isFinite(raw.y) ? raw : fallback[i];
    let p = clampFieldPoint(base, fallback[i]);
    if (Math.hypot(p.x - FIELD_GEOM.cx, p.y - FIELD_GEOM.cy) > FIELD_GEOM.inner) {
      if (outside >= cap) p = movePointToRadius(p, FIELD_GEOM.inR, angle);
      else outside += 1;
    }
    return p;
  });
};
const fieldArrayFromCount = (count, cap = 5) => {
  const out = Math.min(Math.max(0, count || 0), cap);
  const order = cap <= 2 ? [0, 7] : [0, 2, 4, 5, 7];
  return FIELD_ANGLES.map((_, i) => order.slice(0, out).includes(i));
};
const fieldArrayFromLayout = (layout, cap = 5) => {
  const out = (layout?.out || []).slice(0, cap);
  return FIELD_ANGLES.map((_, i) => out.includes(i));
};
function FieldWidget({ open, onClose, fieldOut, fieldSpots, setFieldOut, balls, maxBalls = 120, mini }) {
  const phase = phaseOf(balls, maxBalls);
  const cap = fieldCapFor(balls, maxBalls);
  const initialArr = fieldArrayFromCount(fieldOut, cap);
  const [outArr, setOutArr] = useState(() => initialArr);
  const [spots, setSpots] = useState(() => sanitizeFieldSpots(fieldSpots, initialArr, cap));
  const [viol, setViol] = useState(false);
  const [dragIdx, setDragIdx] = useState(null);
  const svgRef = useRef(null);
  const dragRef = useRef(null);
  useEffect(() => {
    const arr = fieldArrayFromCount(fieldOut, cap);
    const nextSpots = sanitizeFieldSpots(fieldSpots, arr, cap);
    setSpots(nextSpots);
    setOutArr(fieldArrayFromSpots(nextSpots));
  }, [open, fieldOut, fieldSpots, cap]);
  const count = outArr.filter(Boolean).length;
  const commitSpots = (nextSpots) => {
    const arr = fieldArrayFromSpots(nextSpots);
    setSpots(nextSpots);
    setOutArr(arr);
    setFieldOut(arr.filter(Boolean).length, nextSpots);
  };
  const apply = (arr) => commitSpots(fieldSpotsFromArray(arr));
  const toggle = (i) => {
    const arr = [...outArr];
    if (!arr[i]) { if (count >= cap) { setViol(true); setTimeout(() => setViol(false), 600); return; } arr[i] = true; }
    else arr[i] = false;
    apply(arr);
  };
  const preset = (layout) => apply(fieldArrayFromLayout(layout, cap));
  const layouts = FIELD_LAYOUTS.filter((layout) => phase === "powerplay" ? layout.phase === "powerplay" : layout.phase === "normal");
  const svgPointFromEvent = (e) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const matrix = svg.getScreenCTM();
    if (!matrix) return null;
    return pt.matrixTransform(matrix.inverse());
  };
  const updateDraggedSpot = (i, point) => {
    setSpots((prev) => {
      const next = [...prev];
      const fallback = next[i] || fieldPointFor(FIELD_ANGLES[i], FIELD_GEOM.inR);
      let p = clampFieldPoint(point, fallback);
      const excluding = fieldArrayFromSpots(next).filter((isOut, idx) => idx !== i && isOut).length;
      const wantsOutside = Math.hypot(p.x - FIELD_GEOM.cx, p.y - FIELD_GEOM.cy) > FIELD_GEOM.inner;
      if (wantsOutside && excluding >= cap) {
        p = movePointToRadius(p, FIELD_GEOM.inner - 8, FIELD_ANGLES[i]);
        setViol(true);
        setTimeout(() => setViol(false), 600);
      }
      next[i] = p;
      const arr = fieldArrayFromSpots(next);
      setOutArr(arr);
      setFieldOut(arr.filter(Boolean).length, next);
      return next;
    });
  };
  const pointerDown = (e, i) => {
    e.stopPropagation();
    const p = svgPointFromEvent(e);
    if (!p) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragRef.current = { i, startX: p.x, startY: p.y, moved: false };
    setDragIdx(i);
  };
  const pointerMove = (e, i) => {
    if (dragRef.current?.i !== i) return;
    e.stopPropagation();
    const p = svgPointFromEvent(e);
    if (!p) return;
    const d = Math.hypot(p.x - dragRef.current.startX, p.y - dragRef.current.startY);
    if (d > 3) dragRef.current.moved = true;
    updateDraggedSpot(i, p);
  };
  const pointerUp = (e, i) => {
    if (dragRef.current?.i !== i) return;
    e.stopPropagation();
    const wasDrag = dragRef.current.moved;
    dragRef.current = null;
    setDragIdx(null);
    if (!wasDrag) toggle(i);
  };

  if (mini) {
    const arr = fieldArrayFromSpots(sanitizeFieldSpots(fieldSpots, fieldArrayFromCount(fieldOut, cap), cap));
    const miniSpots = sanitizeFieldSpots(fieldSpots, fieldArrayFromCount(fieldOut, cap), cap);
    return (
      <button onClick={onClose} className="cp-glass cp-btn fixed bottom-4 right-4 z-30 flex items-center rounded-2xl p-2 shadow-lg" aria-label={`${fieldOut} fielders outside circle`}>
        <MiniField outArr={arr} spots={miniSpots} />
      </button>
    );
  }
  if (!open) return null;
  const { cx, cy, R, inner } = FIELD_GEOM;
  const textureR = R * 1.34;
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-emerald-950/40 p-4" onClick={onClose}>
      <div className="cp-glass w-full max-w-md rounded-3xl p-5 cp-fade" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-end">
          <button onClick={onClose} className="cp-btn rounded-full bg-white/60 p-1.5"><X className="h-4 w-4 text-emerald-800" /></button>
        </div>
        <div className="mt-1 flex justify-center">
          <svg ref={svgRef} width="320" height="320" viewBox="0 0 320 320" className="max-w-full touch-none">
            <defs>
              <clipPath id="field-texture-clip">
                <circle cx={cx} cy={cy} r={R} />
              </clipPath>
            </defs>
            <circle cx={cx} cy={cy} r={R} fill="#bbf7d0" />
            <image href={FIELD_TEXTURE_URL} x={cx - textureR} y={cy - textureR} width={textureR * 2} height={textureR * 2} preserveAspectRatio="xMidYMid slice" clipPath="url(#field-texture-clip)" />
            <circle cx={cx} cy={cy} r={R} fill="rgba(34,197,94,0.26)" />
            {viol && <circle cx={cx} cy={cy} r={R} fill="none" stroke="#ef4444" strokeWidth="4" />}
            <circle cx={cx} cy={cy} r={inner} fill="none" stroke="#047857" strokeDasharray="5 5" strokeWidth="2" opacity="0.85" />
            <ellipse cx={cx} cy={cy} rx="16" ry="28" fill="#d9a441" opacity="0.75" />
            <rect x={cx - 4} y={cy - 18} width="8" height="36" rx="2" fill="#a16207" />
            {FIELD_ANGLES.map((_, i) => { const { x, y } = spots[i] || fieldPointFor(FIELD_ANGLES[i], outArr[i] ? FIELD_GEOM.outR : FIELD_GEOM.inR); return (
              <g key={i} onPointerDown={(e) => pointerDown(e, i)} onPointerMove={(e) => pointerMove(e, i)} onPointerUp={(e) => pointerUp(e, i)} onPointerCancel={(e) => pointerUp(e, i)} style={{ cursor: dragIdx === i ? "grabbing" : "grab", transition: "transform .25s ease" }}>
                <circle cx={x} cy={y} r={dragIdx === i ? "11" : "9"} fill={outArr[i] ? "#0ea5e9" : "#16a34a"} stroke="#065f46" strokeWidth="1.5" />
                <text x={x} y={y + 22} textAnchor="middle" className="select-none" fontSize="8" fontWeight="800" fill="#065f46">{FIELD_SPOTS[i]}</text>
              </g>
            ); })}
            <circle cx={cx} cy={cy + 24} r="7" fill="#f59e0b" stroke="#92400e" strokeWidth="1.5" />
          </svg>
        </div>
        <div className="mt-3 grid max-h-44 grid-cols-2 gap-2 overflow-y-auto pr-1">
          {layouts.map((layout) => (
            <button key={layout.id} onClick={() => preset(layout)} className="cp-glass cp-btn rounded-xl py-2 text-xs font-bold text-emerald-800">{layout.label}</button>
          ))}
        </div>
        <button onClick={onClose} className="cp-btn mt-3 w-full rounded-2xl bg-emerald-600 py-2.5 font-extrabold text-white">Done</button>
      </div>
    </div>
  );
}
function MiniField({ outArr, spots }) {
  const miniPoint = (i) => {
    const p = spots?.[i];
    if (p && Number.isFinite(p.x) && Number.isFinite(p.y)) {
      const scale = 12 / FIELD_GEOM.R;
      return [13 + (p.x - FIELD_GEOM.cx) * scale, 13 + (p.y - FIELD_GEOM.cy) * scale];
    }
    const ang = (FIELD_ANGLES[i] * Math.PI) / 180;
    const r = outArr[i] ? 10.8 : 6.2;
    return [13 + r * Math.cos(ang), 13 + r * Math.sin(ang)];
  };
  return (
    <svg width="26" height="26" viewBox="0 0 26 26">
      <defs>
        <clipPath id="mini-field-texture-clip">
          <circle cx="13" cy="13" r="12" />
        </clipPath>
      </defs>
      <circle cx="13" cy="13" r="12" fill="#bbf7d0" />
      <image href={FIELD_TEXTURE_URL} x="-3" y="-3" width="32" height="32" preserveAspectRatio="xMidYMid slice" clipPath="url(#mini-field-texture-clip)" />
      <circle cx="13" cy="13" r="12" fill="rgba(34,197,94,0.26)" />
      <circle cx="13" cy="13" r="8.2" fill="none" stroke="#047857" strokeWidth="0.8" strokeDasharray="2 2" />
      {FIELD_ANGLES.map((_, i) => {
        const [x, y] = miniPoint(i);
        return <circle key={i} cx={x} cy={y} r="1.4" fill={outArr[i] ? "#0ea5e9" : "#166534"} />;
      })}
    </svg>
  );
}

/* ====================== match engine hook ================================ */
function useMatch({ lang, sound, difficulty, voice, voicePack, onFinish }) {
  const [match, setMatch] = useState(null);
  const [anim, setAnim] = useState(null);
  const [review, setReview] = useState(null); // {phase:'ask'|'track'|'result', who, result}
  const [pending, setPending] = useState(null);
  const [breakInfo, setBreakInfo] = useState(null);
  const [commentary, setCommentary] = useState("");
  const [commentaryLog, setCommentaryLog] = useState([]);
  const [busy, setBusy] = useState(false);
  const ctxRef = useRef(null);   // {userMeta,oppMeta,userXI,oppXI,battingFirstId}
  const firstRef = useRef(null);
  const secondRef = useRef(null);
  const superRef = useRef(null);
  const superOversRef = useRef([]);
  const superRoundRef = useRef(0);
  const runIdRef = useRef(0);
  const langRef = useRef(lang); langRef.current = lang;
  const soundRef = useRef(sound); soundRef.current = sound;
  const voiceRef = useRef(!!voice); voiceRef.current = !!voice;
  const voicePackRef = useRef(voicePack || "browser"); voicePackRef.current = voicePack || "browser";
  const difficultyRef = useRef(difficulty || "normal"); difficultyRef.current = difficulty || "normal";
  const announce = (call) => playVoiceCommentary(call, voiceRef.current, langRef.current, voicePackRef.current);
  const schedule = (fn, ms) => {
    const runId = runIdRef.current;
    return setTimeout(() => {
      if (runId === runIdRef.current) fn();
    }, ms);
  };

  const buildInnings = (no, batMeta, batXI, bowlMeta, bowlXI, target, userTeamId, opts = {}) => {
    const batters = batXI.map((p) => ({ name: p.name, role: p.role, bat: p.bat, bowl: p.bowl, ov: p.ov, r: 0, b: 0, f4: 0, f6: 0, out: false, how: "" }));
    const userBatting = batMeta.id === userTeamId;
    const openingFieldOut = fieldCapFor(0, opts.maxBalls || 120);
    const openingFieldArr = fieldArrayFromCount(openingFieldOut, openingFieldOut);
    const m = {
      innings: no, runs: 0, wkts: 0, balls: 0, target,
        battingTeamMeta: batMeta, bowlingTeamMeta: bowlMeta,
        battingXI: batXI, bowlingXI: bowlXI,
        batters, strikerIdx: 0, nonStrikerIdx: 1, nextBatterIdx: 2,
        bowlers: {}, bowlerName: null, bowlerPlayer: null, lastBowlerName: null,
        thisOver: [], fow: [],
        reviews: { batting: REVIEWS, bowling: REVIEWS, [batMeta.id]: REVIEWS, [bowlMeta.id]: REVIEWS },
        reviewsByTeam: { [batMeta.id]: REVIEWS, [bowlMeta.id]: REVIEWS },
        reviewsLeft: REVIEWS,
        field: { out: openingFieldOut, spots: fieldSpotsFromArray(openingFieldArr) },
        userBatting, awaitingOpeners: userBatting, awaitingBowler: false, awaitingBatter: false, pendingBatterSlot: null, aiChoice: "safe", done: false,
        maxBalls: opts.maxBalls || 120, maxWkts: opts.maxWkts || 10,
        superOver: !!opts.superOver, superRound: opts.superRound || 0,
    };
    if (userBatting) {
      const nb = pickBowlerFrom(bowlXI, m.bowlers, null, "powerplay", m.maxBalls);
      m.bowlerName = nb.name; m.bowlerPlayer = nb; m.bowlers[nb.name] = { balls: 0, r: 0, w: 0, name: nb.name };
      m.aiChoice = computeAiChoice(m);
    } else { m.awaitingBowler = true; }
    return m;
  };

  function computeAiChoice(nm) {
    const phase = phaseOf(nm.balls, nm.maxBalls || 120);
    const st = nm.batters[nm.strikerIdx];
    const sr = st.b > 0 ? (st.r / st.b) * 100 : 0;
    if (nm.userBatting) {
      const defending = nm.target != null;
      const reqRR = defending ? reqRate(nm) : 0;
      return decideBowlPlan({ phase, defending, reqRR, strikerSR: sr, strikerBalls: st.b });
    }
    const chasing = nm.target != null;
    return decideBatIntent({ phase, wktsInHand: (nm.maxWkts || 10) - nm.wkts, strikerBalls: st.b, strikerSR: sr, chasing, rrr: chasing ? reqRate(nm) : 0, crr: nm.balls > 0 ? nm.runs / (nm.balls / 6) : 0 });
  }

  const start = (cfg) => {
    runIdRef.current += 1;
    ctxRef.current = cfg; firstRef.current = null; secondRef.current = null; superRef.current = null; superOversRef.current = []; superRoundRef.current = 0;
    const { userMeta, oppMeta, userXI, oppXI, userSubs = [], oppSubs = autoPickSubs(oppMeta.squad, oppXI), battingFirstId, userCaptain, oppCaptain, captainsByTeam = {} } = cfg;
    const firstMeta = battingFirstId === userMeta.id ? userMeta : oppMeta;
    const secondMeta = battingFirstId === userMeta.id ? oppMeta : userMeta;
    const firstXI = firstMeta.id === userMeta.id ? userXI : oppXI;
    const secondXI = secondMeta.id === userMeta.id ? userXI : oppXI;
    const m = buildInnings(1, firstMeta, firstXI, secondMeta, secondXI, null, userMeta.id);
    m._secondMeta = secondMeta; m._secondXI = secondXI; m._firstMeta = firstMeta; m._firstXI = firstXI; m._userId = userMeta.id;
    m.subsByTeam = { [userMeta.id]: userSubs, [oppMeta.id]: oppSubs };
    m.captainsByTeam = {
      [userMeta.id]: captainsByTeam[userMeta.id] || userCaptain || userXI?.[0]?.name || null,
      [oppMeta.id]: captainsByTeam[oppMeta.id] || oppCaptain || oppXI?.[0]?.name || null,
    };
    m.impactUsedByTeam = { [userMeta.id]: false, [oppMeta.id]: false };
    m.impactsByTeam = {};
    m.userSubs = userSubs;
    m.impactUsed = false;
    m.impact = null;
    setMatch(m); setAnim(null); setReview(null); setPending(null); setBreakInfo(null); setBusy(false); setCommentary(""); setCommentaryLog([]);
  };

  const restart = () => {
    if (!ctxRef.current) return;
    start(ctxRef.current);
  };

  const cancel = () => {
    runIdRef.current += 1;
    setMatch(null);
    setAnim(null);
    setReview(null);
    setPending(null);
    setBreakInfo(null);
    setBusy(false);
    setCommentary("");
    setCommentaryLog([]);
  };

  const abandonMatch = () => {
    if (!match) return;
    runIdRef.current += 1;
    const live = summarize(match);
    let i1 = firstRef.current;
    let i2 = secondRef.current;
    if (!match.superOver) {
      if (match.innings === 1) i1 = live;
      else i2 = live;
    }
    setAnim(null);
    setReview(null);
    setPending(null);
    setBreakInfo(null);
    setBusy(false);
    setCommentary("Match abandoned at the current score.");
    setMatch((cur) => (cur ? { ...cur, done: true } : cur));
    onFinish({ i1, i2, winnerId: null, margin: "Match abandoned", userWon: false, tie: false, abandoned: true, superOvers: superOversRef.current });
  };

  const distFor = (c, bi, bp) => {
    const phase = phaseOf(c.balls, c.maxBalls || 120);
    const st = c.batters[c.strikerIdx];
    const press = c.target != null ? pressure(c.target, c.runs, c.balls, c.maxBalls || 120) : 0;
    const base = probabilities(bi, bp, st.bat, c.bowlerPlayer.bowl, phase, c.field.out, press);
    return applyDifficulty(base, c.userBatting, difficultyRef.current, bi, bp);
  };

  const previews = useMemo(() => {
    if (!match || match.done || match.awaitingOpeners || match.awaitingBowler || match.awaitingBatter || !match.bowlerPlayer) return null;
    const m = match;
    if (m.userBatting) return { safe: distFor(m, "safe", m.aiChoice), agg: distFor(m, "agg", m.aiChoice), opp: m.aiChoice === "agg" ? "Bowler is attacking" : "Bowler is defending" };
    return { safe: distFor(m, m.aiChoice, "safe"), agg: distFor(m, m.aiChoice, "agg"), opp: m.aiChoice === "agg" ? "Batter looks to attack" : "Batter looks to hold" };
  }, [match]);

    function reviewCount(m, side) {
      if (!m) return 0;
      const teamId = side === "batting" ? m.battingTeamMeta?.id : m.bowlingTeamMeta?.id;
      if (teamId && m.reviewsByTeam && typeof m.reviewsByTeam[teamId] === "number") return m.reviewsByTeam[teamId];
      if (teamId && m.reviews && typeof m.reviews[teamId] === "number") return m.reviews[teamId];
      if (m.reviews && typeof m.reviews[side] === "number") return m.reviews[side];
      return side === "batting" ? (m.reviewsLeft ?? REVIEWS) : REVIEWS;
    }
    function debitReview(m, side) {
      const battingId = m.battingTeamMeta?.id || "batting";
      const bowlingId = m.bowlingTeamMeta?.id || "bowling";
      const sideTeamId = side === "bowling" ? bowlingId : battingId;
      const reviewsByTeam = {
        [battingId]: reviewCount(m, "batting"),
        [bowlingId]: reviewCount(m, "bowling"),
      };
      reviewsByTeam[sideTeamId] = Math.max(0, reviewsByTeam[sideTeamId] - 1);
      const reviews = {
        batting: reviewsByTeam[battingId],
        bowling: reviewsByTeam[bowlingId],
        [battingId]: reviewsByTeam[battingId],
        [bowlingId]: reviewsByTeam[bowlingId],
      };
      return { ...m, reviews, reviewsByTeam, reviewsLeft: reviewsByTeam[battingId] };
    }

  function reduceBall(m, outcome, dis) {
    const nm = JSON.parse(JSON.stringify(m));
    const maxBalls = nm.maxBalls || 120;
    const maxWkts = nm.maxWkts || 10;
    const wicket = outcome === "OUT";
    const runs = wicket ? 0 : parseInt(outcome, 10);
    const st = nm.batters[nm.strikerIdx];
    const br = nm.bowlers[nm.bowlerName];
    st.b += 1;
    if (!wicket) { st.r += runs; if (runs === 4) st.f4 += 1; if (runs === 6) st.f6 += 1; }
    br.balls += 1; br.r += runs; if (wicket) br.w += 1;
    nm.runs += runs; nm.balls += 1;
    const beforeFieldCap = fieldCapFor(m.balls, maxBalls);
    const afterFieldCap = fieldCapFor(nm.balls, maxBalls);
    if (afterFieldCap > beforeFieldCap) {
      const autoArr = fieldArrayFromCount(afterFieldCap, afterFieldCap);
      nm.field = { ...(nm.field || {}), out: afterFieldCap, spots: fieldSpotsFromArray(autoArr) };
    }
    nm.thisOver.push(wicket ? "W" : runs === 0 ? "•" : String(runs));
    if (wicket) {
      nm.wkts += 1; st.out = true; st.how = dis ? dismissalText(dis, nm.bowlerName) : "out";
      nm.fow.push({ score: nm.runs, wkts: nm.wkts, who: st.name, overs: oversStr(nm.balls) });
      if (nm.wkts < maxWkts && nm.balls < maxBalls) {
        if (nm.userBatting) {
          nm.awaitingBatter = true;
          nm.pendingBatterSlot = nm.balls % 6 === 0 ? "nonStriker" : "striker";
          if (nm.pendingBatterSlot === "nonStriker") nm.strikerIdx = nm.nonStrikerIdx;
        } else if (nm.nextBatterIdx < nm.batters.length) {
          nm.strikerIdx = nm.nextBatterIdx; nm.nextBatterIdx += 1;
        }
      }
    } else if (runs === 1 || runs === 3) { const t = nm.strikerIdx; nm.strikerIdx = nm.nonStrikerIdx; nm.nonStrikerIdx = t; }
    let over = false;
    if (nm.wkts >= maxWkts) over = true;
    if (nm.balls >= maxBalls) over = true;
    if (nm.target != null && nm.runs >= nm.target) over = true;
    if (!over && nm.balls % 6 === 0) {
      if (!nm.awaitingBatter) {
        const t = nm.strikerIdx; nm.strikerIdx = nm.nonStrikerIdx; nm.nonStrikerIdx = t;
      }
      nm.lastBowlerName = nm.bowlerName; nm.thisOver = [];
      if (nm.userBatting) {
        const nb = pickBowlerFrom(nm.bowlingXI, nm.bowlers, nm.lastBowlerName, phaseOf(nm.balls, nm.maxBalls || 120), nm.maxBalls || 120);
        nm.bowlerName = nb.name; nm.bowlerPlayer = nb; if (!nm.bowlers[nb.name]) nm.bowlers[nb.name] = { balls: 0, r: 0, w: 0, name: nb.name };
      } else { nm.awaitingBowler = true; }
    }
    if (!over && !nm.awaitingBowler && !nm.awaitingBatter) nm.aiChoice = computeAiChoice(nm);
    if (over) nm.done = true;
    return { nm, over };
  }

  const animDur = (o) => (o === "6" ? 1200 : o === "4" ? 950 : o === "OUT" ? 1300 : 650);
  const okey = (o) => ({ "0": "dot", "1": "one", "2": "two", "3": "three", "4": "four", "6": "six" }[o]);
  const commentaryKey = (m) => m.superOver ? `so-${m.superRound || 1}-${m.target == null ? 1 : 2}-${m.battingTeamMeta.id}` : `inn-${m.innings}-${m.battingTeamMeta.id}`;
  const makeCommentaryEntry = (before, after, text, outcome, dis) => ({
    key: commentaryKey(before),
    teamId: before.battingTeamMeta.id,
    teamShort: before.battingTeamMeta.short,
    teamName: before.battingTeamMeta.name,
    innings: before.innings,
    superOver: before.superOver,
    superRound: before.superRound || 0,
    chase: before.target != null,
    ball: oversStr(after.balls),
    score: `${after.runs}/${after.wkts}`,
    batter: before.batters[before.strikerIdx]?.name || "",
    bowler: before.bowlerName || "",
    event: outcome === "OUT" ? "W" : outcome === "0" ? "•" : outcome,
    text: dis ? `${text} ${dismissalText(dis, before.bowlerName)}` : text,
  });
  const makeImpactCommentaryEntry = (before, after, text) => ({
    key: commentaryKey(before),
    teamId: before.battingTeamMeta.id,
    teamShort: before.battingTeamMeta.short,
    teamName: before.battingTeamMeta.name,
    innings: before.innings,
    superOver: before.superOver,
    superRound: before.superRound || 0,
    chase: before.target != null,
    ball: oversStr(after.balls),
    score: `${after.runs}/${after.wkts}`,
    batter: before.batters[before.strikerIdx]?.name || "",
    bowler: before.bowlerName || "",
    event: "IP",
    text,
  });
  const pushCommentaryEntry = (before, after, text, outcome, dis) => {
    setCommentaryLog((prev) => [...prev, makeCommentaryEntry(before, after, text, outcome, dis)]);
  };

  function summarize(nm) {
    const maxBalls = nm.maxBalls || 120;
    const maxWkts = nm.maxWkts || 10;
    return { teamId: nm.battingTeamMeta.id, meta: nm.battingTeamMeta, runs: nm.runs, wkts: nm.wkts, balls: nm.balls, overs: oversStr(nm.balls), allOut: nm.wkts >= maxWkts, oversUsed: nm.wkts >= maxWkts ? maxBalls / 6 : nm.balls / 6, batters: nm.batters, bowlers: nm.bowlers, fow: nm.fow, maxBalls, rainAffected: nm.rainAffected, superOver: nm.superOver, superRound: nm.superRound };
  }
  function finish(i1, i2) {
    let winnerId = null, margin = "Tied";
    if (i2.runs > i1.runs) { winnerId = i2.teamId; margin = (10 - i2.wkts) + " wicket" + (10 - i2.wkts !== 1 ? "s" : ""); }
    else if (i1.runs > i2.runs) { winnerId = i1.teamId; margin = (i1.runs - i2.runs) + " run" + (i1.runs - i2.runs !== 1 ? "s" : ""); }
    const userId = ctxRef.current.userMeta.id;
    sfx("win", soundRef.current && winnerId === userId);
    onFinish({ i1, i2, winnerId, margin, userWon: winnerId === userId, tie: winnerId === null, superOvers: superOversRef.current });
  }
  function xiForTeam(id) {
    const cfg = ctxRef.current;
    return id === cfg.userMeta.id ? cfg.userXI : cfg.oppXI;
  }
  function startSuperOver() {
    const i1 = firstRef.current, i2 = secondRef.current;
    const round = superRoundRef.current + 1;
    superRoundRef.current = round;
    superRef.current = null;
    const firstBat = round % 2 === 1 ? i2.meta : i1.meta;
    const firstBowl = firstBat.id === i1.teamId ? i2.meta : i1.meta;
    const m = buildInnings(3, firstBat, xiForTeam(firstBat.id), firstBowl, xiForTeam(firstBowl.id), null, ctxRef.current.userMeta.id, { maxBalls: 6, maxWkts: 2, superOver: true, superRound: round });
    m._userId = ctxRef.current.userMeta.id;
    m.captainsByTeam = match?.captainsByTeam || ctxRef.current.captainsByTeam || {};
    const text = `Super Over ${round}: ${firstBat.short} bat first.`;
    setBreakInfo(null); setBusy(false); setCommentary(text); announce(text);
    setMatch(m);
  }
  function startSuperSecond() {
    const m0 = match, s1 = superRef.current;
    const m = buildInnings(4, m0.bowlingTeamMeta, m0.bowlingXI, m0.battingTeamMeta, m0.battingXI, s1.runs + 1, m0._userId, { maxBalls: 6, maxWkts: 2, superOver: true, superRound: m0.superRound });
    m._userId = m0._userId;
    m.captainsByTeam = m0.captainsByTeam || {};
    setBreakInfo(null); setBusy(false); setMatch(m);
  }
  function finishSuperOver(so1, so2) {
    superOversRef.current = [...superOversRef.current, { i1: so1, i2: so2 }];
    if (so2.runs === so1.runs) {
      setBreakInfo({ summary: so2, superStart: true, tiedSuperOver: true, round: superRoundRef.current + 1 });
      setBusy(true);
      return;
    }
    const winnerId = so2.runs > so1.runs ? so2.teamId : so1.teamId;
    const userId = ctxRef.current.userMeta.id;
    sfx("win", soundRef.current && winnerId === userId);
    onFinish({ i1: firstRef.current, i2: secondRef.current, winnerId, margin: "Super Over", userWon: winnerId === userId, tie: false, superOvers: superOversRef.current });
  }
  function endInnings(nm) {
    const s = summarize(nm);
    if (nm.superOver) {
      if (nm.target == null) { superRef.current = s; setBreakInfo({ summary: s, superOver: true }); setBusy(true); }
      else finishSuperOver(superRef.current, s);
    } else if (nm.innings === 1) {
      firstRef.current = s; setBreakInfo({ summary: s }); setBusy(true);
    } else {
      secondRef.current = s;
      if (firstRef.current.runs === s.runs) { setBreakInfo({ summary: s, superStart: true, round: superRoundRef.current + 1 }); setBusy(true); }
      else finish(firstRef.current, s);
    }
  }
  const startSecond = () => {
    const m0 = match; const i1 = firstRef.current;
    const chaseMaxBalls = i1.maxBalls || 120;
    const m = buildInnings(2, m0._secondMeta, m0._secondXI, m0._firstMeta, m0._firstXI, i1.runs + 1, m0._userId, { maxBalls: chaseMaxBalls });
    m._secondMeta = m0._secondMeta; m._secondXI = m0._secondXI; m._firstMeta = m0._firstMeta; m._firstXI = m0._firstXI; m._userId = m0._userId;
    m.subsByTeam = m0.subsByTeam || { [m0._userId]: m0.userSubs || [] };
    m.captainsByTeam = m0.captainsByTeam || {};
    m.impactUsedByTeam = m0.impactUsedByTeam || { [m0._userId]: !!m0.impactUsed };
    m.impactsByTeam = m0.impactsByTeam || (m0.impact ? { [m0._userId]: m0.impact } : {});
    m.userSubs = teamSubsFor(m, m0._userId);
    m.impactUsed = teamImpactUsed(m, m0._userId);
    m.impact = m.impactsByTeam?.[m0._userId] || null;
    m.dlsBaseRuns = i1.runs; m.dlsBaseMaxBalls = chaseMaxBalls; m.originalTarget = i1.runs + 1;
    if (i1.rainAffected) m.rainAffected = true;
    setBreakInfo(null); setBusy(false); setMatch(m);
  };

  const commitNonWicket = (outcome, sourceMatch = match) => {
    const call = lineMetaFor(langRef.current, okey(outcome));
    const text = call.text;
    setCommentary(text);
    announce(call);
    const { nm, over } = reduceBall(sourceMatch, outcome, null);
    pushCommentaryEntry(sourceMatch, nm, text, outcome, null);
    const applied = !over ? maybeApplyAiImpact(nm) : null;
    if (applied) publishAiImpact(nm, applied);
    sfx(outcome, soundRef.current);
    setAnim({ kind: outcome });
      setMatch(applied?.match || nm); setReview(null); setPending(null);
      schedule(() => { setAnim(null); setBusy(false); if (over) endInnings(nm); }, animDur(outcome));
  };
  const commitWicket = (dis, lostReviewSide = null) => {
    const call = lineMetaFor(langRef.current, DISKEY[dis.type]);
    const text = call.text;
    setCommentary(text);
    announce(call);
    const sideToDebit = lostReviewSide || (pending && pending.lostReview ? pending.reviewSide || "batting" : null);
    const base = sideToDebit ? debitReview(match, sideToDebit) : match;
    const { nm, over } = reduceBall(base, "OUT", dis);
    pushCommentaryEntry(base, nm, text, "OUT", dis);
    const applied = !over ? maybeApplyAiImpact(nm) : null;
    if (applied) publishAiImpact(nm, applied);
    sfx("OUT", soundRef.current);
    setAnim({ kind: "OUT", text: dismissalText(dis, match.bowlerName), who: match.batters[match.strikerIdx].name });
      setMatch(applied?.match || nm); setReview(null); setPending(null);
      schedule(() => { setAnim(null); setBusy(false); if (over) endInnings(nm); }, 1350);
  };
  const survive = () => {
    const call = lineMetaFor(langRef.current, "notout");
    const text = call.text;
    setCommentary(text);
    announce(call);
    const { nm, over } = reduceBall(match, "0", null);
    pushCommentaryEntry(match, nm, text, "0", null);
    const applied = !over ? maybeApplyAiImpact(nm) : null;
    if (applied) publishAiImpact(nm, applied);
    setMatch(applied?.match || nm); setReview(null); setPending(null); setAnim(null); setBusy(false);
    if (over) endInnings(nm);
  };

  function resolveReview(dis, sideOverride) {
    const side = sideOverride || pending?.reviewSide || "batting";
    const left = reviewCount(match, side);
      if (side === "bowling") {
        if (dis.trueOut) { setReview({ phase: "result", result: "out", side, reviewsLeft: left }); schedule(() => commitWicket(dis), 1500); }
        else {
          setReview({ phase: "result", result: "notout", side, reviewsLeft: left });
          const base = debitReview(match, "bowling");
          schedule(() => commitNonWicket("0", base), 1500);
        }
        return;
      }
      if (dis.trueOut) { setReview({ phase: "result", result: "out", side, reviewsLeft: left }); setPending((p) => ({ ...(p || {}), dis, reviewSide: "batting", lostReview: true })); schedule(() => commitWicket(dis, "batting"), 1500); }
      else { setReview({ phase: "result", result: "notout", side, reviewsLeft: left }); schedule(() => survive(), 1500); }
  }
  const onChoice = (choice) => {
    if (!previews || busy || !match || match.done || match.awaitingOpeners || match.awaitingBowler || match.awaitingBatter) return;
    setBusy(true);
    const dist = choice === "safe" ? previews.safe : previews.agg;
    const outcome = sampleOutcome(dist);
    if (outcome !== "OUT") {
      if (outcome === "0" && reviewCount(match, "bowling") > 0 && Math.random() < 0.08) {
        const dis = pickNotOutAppeal(match.bowlingXI);
        if (!match.userBatting) { setPending({ dis, reviewSide: "bowling" }); setReview({ phase: "ask", who: "you", decision: "notout", side: "bowling", reviewsLeft: reviewCount(match, "bowling") }); return; }
          const wants = dis.trueOut ? Math.random() < 0.8 : Math.random() < 0.18;
          if (wants) { setPending({ dis, reviewSide: "bowling" }); setReview({ phase: "track", who: "Bowling team", side: "bowling", reviewsLeft: reviewCount(match, "bowling") }); schedule(() => resolveReview(dis, "bowling"), 1600); return; }
      }
      commitNonWicket(outcome); return;
    }
    const dis = pickDismissal(match.bowlingXI, match.bowlerName);
    if (dis.reviewable) {
      if (match.userBatting && reviewCount(match, "batting") > 0) { setPending({ dis, reviewSide: "batting" }); setReview({ phase: "ask", who: "you", decision: "out", side: "batting", reviewsLeft: reviewCount(match, "batting") }); return; }
        const wants = reviewCount(match, "batting") > 0 && (dis.trueOut ? Math.random() < 0.1 : Math.random() < 0.72);
        if (wants) { setPending({ dis, reviewSide: "batting" }); setReview({ phase: "track", who: "Batter", side: "batting", reviewsLeft: reviewCount(match, "batting") }); schedule(() => resolveReview(dis, "batting"), 1600); return; }
    }
    commitWicket(dis);
  };
  const userReview = (yes) => {
    const dis = pending.dis;
    if (!yes) {
      if (pending.reviewSide === "bowling") commitNonWicket("0");
      else commitWicket(dis);
      return;
    }
      setReview({ phase: "track", who: "You", side: pending.reviewSide, reviewsLeft: reviewCount(match, pending.reviewSide) });
      schedule(() => resolveReview(dis, pending.reviewSide), 1600);
  };
  const impactTextFor = (teamId, impactPlayer, replacedPlayer) => {
    const t = teamById(teamId);
    return `Impact Player (${t?.short || "Team"}): ${impactPlayer.name} replaces ${replacedPlayer.name}.`;
  };
  const applyImpactToState = (source, teamId, impactPlayer, replacedPlayer) => {
    if (!source || source.superOver || source.done || teamImpactUsed(source, teamId) || !impactPlayer || !replacedPlayer) return null;
    const c = JSON.parse(JSON.stringify(source));
    const teamBattingNow = c.battingTeamMeta.id === teamId;
    const teamBowlingNow = c.bowlingTeamMeta.id === teamId;
    if (!teamBattingNow && !teamBowlingNow) return null;
    const xiKey = teamBattingNow ? "battingXI" : "bowlingXI";
    const activeXi = c[xiKey] || [];
    if (impactPlayer.ov && overseasCount(activeXi) >= OVERSEAS_CAP) return null;
    const striker = c.batters?.[c.strikerIdx]?.name;
    const nonStriker = c.batters?.[c.nonStrikerIdx]?.name;
    if (teamBattingNow && (replacedPlayer.name === striker || replacedPlayer.name === nonStriker)) return null;
    if (teamBowlingNow && replacedPlayer.name === c.bowlerName) return null;

    const impact = { ...impactPlayer, impactStatus: "impact" };
    const sub = { ...replacedPlayer, impactStatus: "sub" };
    const replaceInXi = (xi = []) => xi.map((p) => p.name === replacedPlayer.name ? impact : p);
    c[xiKey] = replaceInXi(activeXi);
    if (c._firstMeta?.id === teamId) c._firstXI = replaceInXi(c._firstXI);
    if (c._secondMeta?.id === teamId) c._secondXI = replaceInXi(c._secondXI);
    if (teamBattingNow) {
      const idx = c.batters.findIndex((b) => b.name === replacedPlayer.name);
      const newBatter = { name: impact.name, role: impact.role, bat: impact.bat, bowl: impact.bowl, ov: impact.ov, r: 0, b: 0, f4: 0, f6: 0, out: false, how: "", impactStatus: "impact" };
      if (idx >= 0) {
        const old = c.batters[idx];
        const hasPlayed = old.b > 0 || old.out || idx === c.strikerIdx || idx === c.nonStrikerIdx;
        if (hasPlayed) {
          c.batters[idx] = { ...old, impactStatus: "sub" };
          if (!c.batters.some((b) => b.name === impact.name)) c.batters.push(newBatter);
        } else {
          c.batters[idx] = newBatter;
        }
      } else {
        c.batters.push(newBatter);
      }
    }
    if (c.bowlers?.[replacedPlayer.name]) c.bowlers[replacedPlayer.name].impactStatus = "sub";
    const currentSubs = teamSubsFor(c, teamId);
    c.subsByTeam = { ...(c.subsByTeam || {}), [teamId]: currentSubs.filter((p) => p.name !== impactPlayer.name) };
    c.impactUsedByTeam = { ...(c.impactUsedByTeam || {}), [teamId]: true };
    c.impactsByTeam = { ...(c.impactsByTeam || {}), [teamId]: { in: impact, out: sub } };
    c.userSubs = teamSubsFor(c, c._userId);
    c.impactUsed = teamImpactUsed(c, c._userId);
    c.impact = c.impactsByTeam?.[c._userId] || null;
    if (!c.awaitingBowler && !c.awaitingBatter && c.bowlerPlayer) c.aiChoice = computeAiChoice(c);
    return { match: c, teamId, impact, sub, text: impactTextFor(teamId, impact, sub) };
  };
  const chooseAiImpact = (state) => {
    if (!state || state.superOver || state.done) return null;
    const aiTeamId = state.battingTeamMeta.id === state._userId ? state.bowlingTeamMeta.id : state.battingTeamMeta.id;
    if (teamImpactUsed(state, aiTeamId)) return null;
    const teamBattingNow = state.battingTeamMeta.id === aiTeamId;
    const xi = teamBattingNow ? state.battingXI : state.bowlingXI;
    const bench = teamSubsFor(state, aiTeamId).filter((p) => !(p.ov && overseasCount(xi) >= OVERSEAS_CAP));
    if (!bench.length) return null;
    const phase = phaseOf(state.balls, state.maxBalls || 120);
    const ballsLeft = Math.max(0, (state.maxBalls || 120) - state.balls);
    if (teamBattingNow) {
      const activeNames = new Set([state.batters?.[state.strikerIdx]?.name, state.batters?.[state.nonStrikerIdx]?.name].filter(Boolean));
      const replacePool = xi
        .filter((p) => !activeNames.has(p.name) && p.impactStatus !== "sub")
        .map((p) => {
          const b = state.batters.find((x) => x.name === p.name);
          const used = !!b && (b.b > 0 || b.out);
          return { p, used };
        })
        .sort((a, b) => Number(a.used) - Number(b.used) || a.p.bat - b.p.bat);
      const bestImpact = [...bench].sort((a, b) => b.bat - a.bat)[0];
      const replaced = replacePool[0]?.p;
      if (!bestImpact || !replaced || bestImpact.bat <= replaced.bat + 5) return null;
      const crr = state.balls > 0 ? state.runs / (state.balls / 6) : 0;
      const projected = state.runs + ballsLeft * (state.balls > 0 ? state.runs / state.balls : 1.35) * (1 - (state.wkts / (state.maxWkts || 10)) * 0.25);
      const chasePressure = state.target != null && ballsLeft > 0 && reqRate(state) > crr + 1.5;
      const collapse = state.wkts >= (state.balls < 48 ? 3 : 4);
      const lowProjection = state.target == null && state.balls >= 36 && projected < 165;
      const deathPush = phase === "death" && bestImpact.bat > replaced.bat + 8;
      if (state.balls >= 12 && (chasePressure || collapse || lowProjection || deathPush)) {
        return { teamId: aiTeamId, impactPlayer: bestImpact, replacedPlayer: replaced };
      }
      return null;
    }

    const replacePool = xi
      .filter((p) => p.name !== state.bowlerName && p.impactStatus !== "sub")
      .sort((a, b) => Number(canBowl(a)) - Number(canBowl(b)) || a.bowl - b.bowl || a.bat - b.bat);
    const bowlingBench = bench.filter(canBowl).length ? bench.filter(canBowl) : bench;
    const bestImpact = [...bowlingBench].sort((a, b) => b.bowl - a.bowl)[0];
    const replaced = replacePool[0];
    if (!bestImpact || !replaced || bestImpact.bowl <= replaced.bowl + 5) return null;
    const crr = state.balls > 0 ? state.runs / (state.balls / 6) : 0;
    const projected = state.runs + ballsLeft * (state.balls > 0 ? state.runs / state.balls : 1.38) * (1 - (state.wkts / (state.maxWkts || 10)) * 0.18);
    const chaseEasy = state.target != null && ballsLeft > 18 && reqRate(state) < Math.max(8.5, crr + 0.8);
    const userFlying = state.target == null && state.balls >= 24 && projected > 175;
    const deathNeeded = phase === "death" && bestImpact.bowl > replaced.bowl + 8;
    const wicketsNeeded = state.balls >= 36 && state.wkts <= 2 && crr >= 9.5;
    if (state.balls >= 6 && (chaseEasy || userFlying || deathNeeded || wicketsNeeded)) {
      return { teamId: aiTeamId, impactPlayer: bestImpact, replacedPlayer: replaced };
    }
    return null;
  };
  const maybeApplyAiImpact = (state) => {
    const plan = chooseAiImpact(state);
    return plan ? applyImpactToState(state, plan.teamId, plan.impactPlayer, plan.replacedPlayer) : null;
  };
  const publishAiImpact = (before, applied) => {
    if (!applied) return;
    setCommentary(applied.text);
    announce(applied.text);
    setCommentaryLog((prev) => [...prev, makeImpactCommentaryEntry(before, applied.match, applied.text)]);
  };
  const chooseOpeners = (names = []) => {
    if (!match || !match.awaitingOpeners || names.length !== 2) return;
    const selected = names.filter(Boolean);
    if (new Set(selected).size !== 2) return;
    const c = JSON.parse(JSON.stringify(match));
    const hasBoth = selected.every((name) => c.batters.some((b) => b.name === name));
    if (!hasBoth) return;
    const selectedSet = new Set(selected);
    c.batters = [
      ...selected.map((name) => c.batters.find((b) => b.name === name)).filter(Boolean),
      ...c.batters.filter((b) => !selectedSet.has(b.name)),
    ];
    c.battingXI = [
      ...selected.map((name) => c.battingXI.find((p) => p.name === name)).filter(Boolean),
      ...c.battingXI.filter((p) => !selectedSet.has(p.name)),
    ];
    c.strikerIdx = 0;
    c.nonStrikerIdx = 1;
    c.nextBatterIdx = 2;
    c.awaitingOpeners = false;
    c.aiChoice = computeAiChoice(c);
    setCommentary(`${selected[0]} and ${selected[1]} will open for ${c.battingTeamMeta.short}.`);
    setMatch(c);
  };
  const chooseBowler = (player) => {
    const c = JSON.parse(JSON.stringify(match));
    c.bowlerName = player.name; c.bowlerPlayer = player;
    if (!c.bowlers[player.name]) c.bowlers[player.name] = { balls: 0, r: 0, w: 0, name: player.name };
    c.awaitingBowler = false; c.aiChoice = computeAiChoice(c);
    const applied = maybeApplyAiImpact(c);
    if (applied) publishAiImpact(c, applied);
    setMatch(applied?.match || c);
  };
  const chooseBatter = (idx) => {
    const c = JSON.parse(JSON.stringify(match));
    if (c.pendingBatterSlot === "nonStriker") c.nonStrikerIdx = idx;
    else c.strikerIdx = idx;
    c.awaitingBatter = false;
    c.pendingBatterSlot = null;
    c.nextBatterIdx = Math.max(c.nextBatterIdx || 0, idx + 1);
    if (!c.awaitingBowler) c.aiChoice = computeAiChoice(c);
    const applied = maybeApplyAiImpact(c);
    if (applied) publishAiImpact(c, applied);
    setMatch(applied?.match || c);
  };
  const useImpactPlayer = (impactPlayer, replacedPlayer) => {
    if (!match || teamImpactUsed(match, match._userId) || match.superOver || !impactPlayer || !replacedPlayer) return;
    const applied = applyImpactToState(match, match._userId, impactPlayer, replacedPlayer);
    if (!applied) return;
    setCommentary(applied.text);
    announce(applied.text);
    setCommentaryLog((prev) => [...prev, makeImpactCommentaryEntry(match, applied.match, applied.text)]);
    setMatch(applied.match);
  };
  const applyRainDelay = () => {
    if (!match || match.superOver || match.done) return;
    const currentMax = match.maxBalls || 120;
    if (currentMax <= 30 || match.balls >= currentMax - 6) return;
    const c = JSON.parse(JSON.stringify(match));
    const cuts = [12, 18, 24, 30];
    const cut = cuts[Math.floor(Math.random() * cuts.length)];
    const newMax = Math.max(30, c.balls + 6, currentMax - cut);
    if (newMax >= currentMax) return;
    c.maxBalls = newMax;
    c.rainAffected = true;
    if (c.target != null) {
      const baseRuns = c.dlsBaseRuns ?? Math.max(0, c.originalTarget ? c.originalTarget - 1 : c.target - 1);
      const baseMax = c.dlsBaseMaxBalls || currentMax;
      c.dlsBaseRuns = baseRuns;
      c.dlsBaseMaxBalls = baseMax;
      c.originalTarget = c.originalTarget || c.target;
      c.target = dlsTarget(baseRuns, newMax, baseMax);
      c.dlsApplied = true;
    }
      if ((c.target != null && c.runs >= c.target) || c.balls >= c.maxBalls) c.done = true;
      const text = c.target != null
        ? `Rain delay: innings reduced to ${totalOvers(newMax)} overs. DLS target ${c.target}. ${matchConditionsText(newMax)}.`
        : `Rain delay: innings reduced to ${totalOvers(newMax)} overs. ${matchConditionsText(newMax)}.`;
    setCommentary(text);
    announce(text);
      setMatch(c);
      if (c.done) schedule(() => endInnings(c), 500);
  };
  const setFieldOut = (n, spots = null) => setMatch((m) => {
    if (!m) return m;
    if (m.userBatting || m.done) return m;
    const cap = fieldCapFor(m.balls, m.maxBalls || 120);
    const cappedOut = clamp(n, 0, cap);
    const fallbackArr = fieldArrayFromCount(cappedOut, cap);
    if (spots) {
      const nextSpots = sanitizeFieldSpots(spots, fallbackArr, cap);
      const nextOut = clamp(fieldArrayFromSpots(nextSpots).filter(Boolean).length, 0, cap);
      return { ...m, field: { ...(m.field || {}), out: nextOut, spots: nextSpots } };
    }
    const existingSpots = sanitizeFieldSpots(m.field?.spots, fallbackArr, cap);
    return { ...m, field: { ...(m.field || {}), out: cappedOut, spots: existingSpots } };
  });

  const simRest = (limitBalls = null) => {
    if (!match) return;
    let c = JSON.parse(JSON.stringify(match));
    if (c.awaitingOpeners) return;
    const newEntries = [];
    let guard = 0;
    const stopAtBalls = limitBalls ? Math.min(c.maxBalls || 120, c.balls + limitBalls) : null;
    while (!c.done && guard++ < 400 && (!stopAtBalls || c.balls < stopAtBalls)) {
      if (c.awaitingBatter) {
        const idx = c.batters.findIndex((b, i) => !b.out && i !== c.strikerIdx && i !== c.nonStrikerIdx);
        if (idx >= 0) {
          if (c.pendingBatterSlot === "nonStriker") c.nonStrikerIdx = idx;
          else c.strikerIdx = idx;
          c.nextBatterIdx = Math.max(c.nextBatterIdx || 0, idx + 1);
        }
        c.awaitingBatter = false; c.pendingBatterSlot = null;
        if (!c.awaitingBowler) c.aiChoice = computeAiChoice(c);
      }
      if (c.awaitingBowler) {
        const nb = pickBowlerFrom(c.bowlingXI, c.bowlers, c.lastBowlerName, phaseOf(c.balls, c.maxBalls || 120), c.maxBalls || 120);
        c.bowlerName = nb.name; c.bowlerPlayer = nb; if (!c.bowlers[nb.name]) c.bowlers[nb.name] = { balls: 0, r: 0, w: 0, name: nb.name };
        c.awaitingBowler = false; c.aiChoice = computeAiChoice(c);
      }
      const applied = maybeApplyAiImpact(c);
      if (applied) {
        newEntries.push(makeImpactCommentaryEntry(c, applied.match, applied.text));
        c = applied.match;
      }
      const phase = phaseOf(c.balls, c.maxBalls || 120); const st = c.batters[c.strikerIdx]; const sr = st.b > 0 ? (st.r / st.b) * 100 : 0;
      let userChoice;
      if (c.userBatting) { const chasing = c.target != null; userChoice = decideBatIntent({ phase, wktsInHand: (c.maxWkts || 10) - c.wkts, strikerBalls: st.b, strikerSR: sr, chasing, rrr: chasing ? reqRate(c) : 0, crr: c.balls > 0 ? c.runs / (c.balls / 6) : 0 }); }
      else userChoice = decideBowlPlan({ phase, defending: c.target != null, reqRR: c.target != null ? reqRate(c) : 0, strikerSR: sr, strikerBalls: st.b });
      const dist = c.userBatting ? distFor(c, userChoice, c.aiChoice) : distFor(c, c.aiChoice, userChoice);
      const out = sampleOutcome(dist);
      const dis = out === "OUT" ? pickDismissal(c.bowlingXI, c.bowlerName) : null;
      const before = JSON.parse(JSON.stringify(c));
      const text = out === "OUT" ? lineFor(langRef.current, DISKEY[dis.type]) : lineFor(langRef.current, okey(out));
      const res = reduceBall(c, out, dis);
      newEntries.push(makeCommentaryEntry(before, res.nm, text, out, dis));
      c = res.nm;
    }
    if (newEntries.length) setCommentaryLog((prev) => [...prev, ...newEntries]);
    setMatch(c); setAnim(null); setReview(null); setPending(null); setBusy(false);
    if (c.done) {
      endInnings(c);
    } else if (limitBalls) {
      setCommentary(`Auto-play paused after ${Math.round(limitBalls / 6)} overs.`);
    }
  };

    return { match, previews, anim, review, breakInfo, commentary, commentaryLog, busy, start, restart, cancel, abandonMatch, onChoice, userReview, chooseOpeners, chooseBowler, chooseBatter, useImpactPlayer, applyRainDelay, setFieldOut, startSecond, startSuperOver, startSuperSecond, simRest, firstInnings: firstRef };
}

/* ====================== match screen ===================================== */
function ScoreNum({ value }) {
  const [k, setK] = useState(0);
  useEffect(() => { setK((x) => x + 1); }, [value]);
  return <span key={k} className="inline-block cp-tab" style={{ animation: "cp-pop .3s ease" }}>{value}</span>;
}
const impactStatusFor = (m, name) => {
  if (!m || !name) return null;
  for (const [, impact] of impactEntriesFor(m)) {
    if (impact.in?.name === name) return "impact";
    if (impact.out?.name === name) return "sub";
  }
  return null;
};
function OpeningPairModal({ team, xi, onConfirm }) {
  const defaultNames = useMemo(() => (xi || []).slice(0, 2).map((p) => p.name), [xi]);
  const [picked, setPicked] = useState(defaultNames);
  useEffect(() => { setPicked(defaultNames); }, [defaultNames]);
  const toggle = (p) => {
    setPicked((cur) => {
      if (cur.includes(p.name)) return cur.filter((name) => name !== p.name);
      if (cur.length < 2) return [...cur, p.name];
      return [cur[0], p.name];
    });
  };
  const canStart = picked.length === 2;
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-emerald-950/60 p-4" onClick={(e) => e.stopPropagation()}>
      <div className="cp-glass mx-auto my-6 w-full max-w-2xl rounded-3xl p-5 cp-fade" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3">
          <Badge team={team} />
          <div className="min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-600">Before batting</div>
            <div className="truncate text-2xl font-black text-emerald-950">Select openers</div>
          </div>
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {(xi || []).map((p) => {
            const order = picked.indexOf(p.name);
            const selected = order >= 0;
            return (
              <button key={p.name} onClick={() => toggle(p)} className={`cp-btn flex items-center justify-between gap-3 rounded-2xl px-3 py-2 text-left ${selected ? "bg-emerald-600 text-white shadow" : "bg-white/60 text-emerald-900"}`}>
                <PlayerName name={p.name} ov={p.ov} size="sm" className="min-w-0 text-sm font-bold" />
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-black ${selected ? "bg-white/20 text-white" : "bg-emerald-50 text-emerald-700"}`}>
                  {selected ? `Opener ${order + 1}` : "Pick"}
                </span>
              </button>
            );
          })}
        </div>
        <button disabled={!canStart} onClick={() => onConfirm(picked)} className={`cp-btn mt-4 w-full rounded-2xl py-3 text-base font-extrabold text-white ${canStart ? "bg-gradient-to-r from-emerald-500 to-green-600 shadow-lg" : "bg-emerald-300"}`}>
          Start batting
        </button>
      </div>
    </div>
  );
}
function MatchScreen({ eng, lang, onExit, onSettings, accent }) {
  const { match: m, previews, anim, review, breakInfo, commentary, commentaryLog, busy } = eng;
  const [showCard, setShowCard] = useState(false);
  const [showComm, setShowComm] = useState(false);
  const [fieldOpen, setFieldOpen] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [showImpact, setShowImpact] = useState(false);
  const [showAutoPlay, setShowAutoPlay] = useState(false);
  const userIsBattingNow = !!m && m.battingTeamMeta.id === m._userId;
  const canEditField = !!m && !userIsBattingNow && !m.done;
  useEffect(() => {
    if (!canEditField && fieldOpen) setFieldOpen(false);
  }, [canEditField, fieldOpen]);
  if (!m) return null;
  const st = m.batters[m.strikerIdx], ns = m.batters[m.nonStrikerIdx];
  const crr = m.balls > 0 ? (m.runs / (m.balls / 6)).toFixed(2) : "0.00";
  const need = m.target != null ? m.target - m.runs : null;
  const matchMaxBalls = m.maxBalls || 120;
  const ballsLeft = Math.max(0, matchMaxBalls - m.balls);
  const projectedScore = m.target == null
    ? Math.round(m.runs + ballsLeft * (m.balls > 0 ? m.runs / m.balls : (m.superOver ? 1.55 : 1.38)) * (1 - (m.wkts / (m.maxWkts || 10)) * 0.25))
    : null;
  const projectedOversText = m.superOver ? "after 1 over" : `after ${totalOvers(matchMaxBalls)} overs`;
  const rrr = m.target != null && need > 0 && ballsLeft > 0 ? (need / (ballsLeft / 6)).toFixed(2) : null;
  const dlsPar = m.dlsApplied ? dlsParScore(m) : null;
  const dlsDiff = dlsPar != null ? m.runs - dlsPar : null;
  const bowlerLimitFor = (p) => bowlerMaxBallsFor(p.name, m.bowlers, matchMaxBalls);
  const availableBowlers = m.bowlingXI.filter(canBowl).filter((p) => (m.bowlers[p.name]?.balls || 0) < bowlerLimitFor(p));
  const bowlOpts = m.userBatting ? [] : (availableBowlers.filter((p) => p.name !== m.lastBowlerName).length ? availableBowlers.filter((p) => p.name !== m.lastBowlerName) : availableBowlers);
  const batOpts = m.awaitingBatter ? m.batters
    .map((b, idx) => ({ ...b, idx }))
    .filter((b) => !b.out && b.idx !== m.strikerIdx && b.idx !== m.nonStrikerIdx) : [];
  const reviewCountFor = (team, side, legacy) => m.reviewsByTeam?.[team.id] ?? m.reviews?.[team.id] ?? m.reviews?.[side] ?? legacy ?? REVIEWS;
  const batReviews = reviewCountFor(m.battingTeamMeta, "batting", m.reviewsLeft);
  const bowlReviews = reviewCountFor(m.bowlingTeamMeta, "bowling");
  const winProb = liveWinProbability(m);
  const userTeam = teamById(m._userId);
  const winTone = winProb >= 60 ? "bg-emerald-500" : winProb >= 40 ? "bg-amber-500" : "bg-rose-500";
  const winText = winProb >= 60 ? "text-emerald-700" : winProb >= 40 ? "text-amber-700" : "text-rose-600";
  const matchActionLocked = busy || !!anim || !!review || !!m.awaitingOpeners;
  const userActiveXI = userIsBattingNow ? m.battingXI : m.bowlingXI;
  const userImpactUsed = teamImpactUsed(m, m._userId);
  const userBench = teamSubsFor(m, m._userId);
  const impactAvailable = !m.superOver && !m.done && !userImpactUsed && userBench.length > 0;
  const impactSummary = impactEntriesFor(m);
  return (
    <Shell>
      {/* top bar */}
      <div className="flex items-center gap-2">
        <button onClick={() => setShowOptions(true)} className="cp-glass cp-btn rounded-xl p-2" aria-label="Match options"><Menu className="h-4 w-4 text-emerald-800" /></button>
        <div className="flex items-center gap-2 text-sm font-bold text-emerald-900">
          <Badge team={m.battingTeamMeta} size="sm" /> batting · bowling <Badge team={m.bowlingTeamMeta} size="sm" />
        </div>
        <div className="ml-auto flex gap-2">
          <button onClick={() => setShowImpact(true)} disabled={!impactAvailable || matchActionLocked} className={`cp-glass cp-btn rounded-xl p-2 disabled:opacity-40 ${userImpactUsed ? "bg-emerald-100" : ""}`} aria-label="Impact player">
            <Award className={`h-4 w-4 ${userImpactUsed ? "text-emerald-700" : "text-amber-600"}`} />
          </button>
          {!m.superOver && (
            <button onClick={eng.applyRainDelay} disabled={matchActionLocked || m.done || (m.maxBalls || 120) <= 30 || m.balls >= (m.maxBalls || 120) - 6} className="cp-glass cp-btn rounded-xl p-2 disabled:opacity-40" aria-label="Rain delay">
              <CloudRain className="h-4 w-4 text-sky-700" />
            </button>
          )}
          <button onClick={() => setShowComm(true)} className="cp-glass cp-btn rounded-xl p-2" aria-label="Commentary"><Info className="h-4 w-4 text-emerald-800" /></button>
          <button onClick={() => setShowCard(true)} className="cp-glass cp-btn rounded-xl p-2" aria-label="Scorecard"><ListOrdered className="h-4 w-4 text-emerald-800" /></button>
          <button onClick={onSettings} className="cp-glass cp-btn rounded-xl p-2" aria-label="Settings"><SettingsIcon className="h-4 w-4 text-emerald-800" /></button>
        </div>
      </div>

        {/* scoreboard */}
        <div className="cp-glass mt-3 rounded-3xl p-4">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-emerald-600">
                {m.superOver ? `Super Over ${m.superRound || 1}` : `Innings ${m.innings}`} · {phaseOf(m.balls, m.maxBalls || 120) === "powerplay" ? "Powerplay" : phaseOf(m.balls, m.maxBalls || 120) === "death" ? "Death overs" : "Middle"}
              </div>
              <div className="text-4xl font-black text-emerald-950 leading-none">
                <ScoreNum value={m.runs} />/<ScoreNum value={m.wkts} />
              </div>
              <div className="text-sm font-semibold text-emerald-700 cp-tab">{oversStr(m.balls)} ov · CRR {crr}</div>
              {m.rainAffected && <div className="mt-1 text-[11px] font-bold text-sky-700">{matchConditionsText(m.maxBalls || 120)}</div>}
            </div>
            <div className="text-right">
              <div className="space-y-1 text-[11px] font-bold text-emerald-600">
                <div className="flex items-center justify-end gap-1">
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: m.battingTeamMeta.primary }} />
                    {m.battingTeamMeta.short} reviews
                  </span>
                  {[0, 1].map((i) => <span key={i} className={`inline-block h-2.5 w-2.5 rounded-full ${i < batReviews ? "bg-emerald-500" : "bg-emerald-200"}`} />)}
                </div>
                <div className="flex items-center justify-end gap-1">
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: m.bowlingTeamMeta.primary }} />
                    {m.bowlingTeamMeta.short} reviews
                  </span>
                  {[0, 1].map((i) => <span key={i} className={`inline-block h-2.5 w-2.5 rounded-full ${i < bowlReviews ? "bg-sky-500" : "bg-sky-100"}`} />)}
                </div>
              </div>
              {m.target != null && (
                <div className="mt-1 rounded-2xl bg-emerald-600/90 px-3 py-1.5 text-white">
                  <div className="text-[10px] font-bold uppercase tracking-wider opacity-90">{m.dlsApplied ? "DLS target" : "Target"} {m.target}</div>
                  <div className="text-sm font-extrabold cp-tab">{need > 0 ? `Need ${need} off ${ballsLeft}` : "Done"}</div>
                  <div className="mt-0.5 flex items-center justify-end gap-1 text-[11px] font-semibold cp-tab">
                    <span className="opacity-90">Required rate</span>
                    <span className="text-sm font-extrabold">{rrr || "--"}</span>
                  </div>
                  {m.dlsApplied && dlsPar != null && (
                    <div className="mt-0.5 flex items-center justify-end gap-1 text-[11px] font-semibold cp-tab">
                      <span className="opacity-90">DLS par</span>
                      <span className="text-sm font-extrabold">{dlsPar}</span>
                      <span className={dlsDiff >= 0 ? "text-emerald-100" : "text-amber-100"}>{dlsDiff >= 0 ? `+${dlsDiff}` : dlsDiff}</span>
                    </div>
                  )}
                </div>
              )}
              {m.target == null && (
                <div className="mt-1 rounded-2xl bg-emerald-600/90 px-3 py-1.5 text-white">
                  <div className="text-[10px] font-bold uppercase tracking-wider opacity-90">Projected score</div>
                  <div className="text-2xl font-black cp-tab">{projectedScore}</div>
                  <div className="text-[11px] font-semibold opacity-90">{projectedOversText}</div>
                </div>
              )}
            </div>
          </div>

          {/* batters & bowler */}
        <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
          <div className="rounded-2xl bg-white/50 p-2.5">
            <div className="flex items-center justify-between gap-2"><PlayerName name={st.name} ov={st.ov} size="sm" status={impactStatusFor(m, st.name)} captain={isCaptainFor(m, m.battingTeamMeta.id, st.name)} className="font-bold text-emerald-900" /><span className="text-amber-500">●</span><span className="ml-auto cp-tab font-extrabold">{st.r} <span className="text-xs font-medium text-emerald-500">({st.b})</span></span></div>
            <div className="flex items-center justify-between gap-2 text-emerald-600"><PlayerName name={ns.name} ov={ns.ov} size="sm" status={impactStatusFor(m, ns.name)} captain={isCaptainFor(m, m.battingTeamMeta.id, ns.name)} /><span className="ml-auto cp-tab">{ns.r} <span className="text-xs">({ns.b})</span></span></div>
          </div>
          <div className="rounded-2xl bg-white/50 p-2.5">
            <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-500">Bowling</div>
            {m.bowlerPlayer ? (
              <div className="flex items-center justify-between gap-2"><PlayerName name={m.bowlerName} ov={m.bowlerPlayer?.ov} size="sm" status={impactStatusFor(m, m.bowlerName)} captain={isCaptainFor(m, m.bowlingTeamMeta.id, m.bowlerName)} className="font-bold text-emerald-900" />
                <span className="cp-tab text-xs font-semibold text-emerald-600">{oversStr(m.bowlers[m.bowlerName]?.balls || 0)}-{m.bowlers[m.bowlerName]?.r || 0}-{m.bowlers[m.bowlerName]?.w || 0}</span></div>
            ) : <div className="text-emerald-500">Pick a bowler…</div>}
          </div>
        </div>

        {/* this over */}
        <div className="mt-2 flex items-center gap-1.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-500">This over</span>
          <div className="flex gap-1">
            {m.thisOver.length === 0 && <span className="text-xs text-emerald-400">—</span>}
            {m.thisOver.map((b, i) => (
              <span key={i} className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-extrabold ${b === "W" ? "bg-rose-500 text-white" : b === "4" ? "bg-emerald-500 text-white" : b === "6" ? "bg-amber-500 text-white" : b === "•" ? "bg-white/70 text-emerald-400" : "bg-emerald-100 text-emerald-700"}`}>{b}</span>
            ))}
          </div>
        </div>
        <div className="mt-3 rounded-2xl bg-white/50 p-2.5">
          <div className="mb-1 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-emerald-600">
            <span>{userTeam?.short || "You"} win probability</span>
            <span className={`text-sm ${winText}`}>{winProb}%</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-white/70">
            <div className={`h-full rounded-full ${winTone}`} style={{ width: `${winProb}%`, transition: "width .35s ease" }} />
          </div>
        </div>
        {impactSummary.length > 0 && (
          <div className="mt-2 rounded-2xl bg-white/55 p-2.5 text-xs font-bold text-emerald-800">
            <div className="text-[10px] font-black uppercase tracking-wider text-emerald-500">Impact used</div>
            {impactSummary.map(([teamId, item]) => {
              const t = teamById(teamId);
              return (
                <div key={teamId} className="mt-1 flex flex-wrap items-center gap-2">
                  {t && <Badge team={t} size="sm" />}
                  <PlayerName name={item.in.name} ov={item.in.ov} size="sm" status="impact" />
                  <span className="text-emerald-500">for</span>
                  <PlayerName name={item.out.name} ov={item.out.ov} size="sm" status="sub" />
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* decision / bowler picker */}
      {m.awaitingOpeners ? null : m.awaitingBatter ? (
        <div className="cp-glass mt-3 rounded-3xl p-4 cp-fade">
          <Eyebrow>Wicket down — choose next batter</Eyebrow>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {batOpts.map((p) => (
              <button key={p.name} onClick={() => eng.chooseBatter(p.idx)} className="cp-btn rounded-2xl bg-white/60 p-2.5 text-left hover:bg-emerald-500/90 hover:text-white">
                <PlayerName name={p.name} ov={p.ov} size="sm" className="text-sm font-bold leading-tight" />
                <div className="text-[10px] opacity-80">{p.role} · Bat {p.bat}</div>
              </button>
            ))}
          </div>
        </div>
        ) : m.awaitingBowler ? (
          <div className="cp-glass mt-3 rounded-3xl p-4 cp-fade">
            <Eyebrow>End of over — choose your bowler</Eyebrow>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {bowlOpts.map((p) => (
                <button key={p.name} onClick={() => eng.chooseBowler(p)} className="cp-btn rounded-2xl bg-white/60 p-2.5 text-left hover:bg-emerald-500/90 hover:text-white">
                  <PlayerName name={p.name} ov={p.ov} size="sm" className="text-sm font-bold leading-tight" />
                  <div className="text-[10px] opacity-80">Bowl {p.bowl} · {oversStr(m.bowlers[p.name]?.balls || 0)}/{oversStr(bowlerLimitFor(p))} done</div>
                </button>
              ))}
            </div>
          </div>
      ) : previews ? (
        <div className="mt-3">
          <div className="mb-2 flex items-center justify-center gap-2 text-[12px] font-bold text-emerald-700">
            <Zap className="h-3.5 w-3.5 text-amber-500" /> {previews.opp}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button disabled={busy} onClick={() => eng.onChoice("safe")} className="cp-glass cp-btn rounded-3xl p-4 text-left disabled:opacity-60">
              <div className="flex items-center gap-2"><Shield className="h-5 w-5 text-emerald-600" /><span className="text-lg font-black text-emerald-800">SAFE</span></div>
              <div className="mt-2"><OddsBar probs={previews.safe} /></div>
              <div className="mt-2"><OddsLine probs={previews.safe} /></div>
              <div className="mt-1 text-[10px] text-emerald-500">{m.userBatting ? "Knock it around for 0/1/2" : "Contain — choke the boundaries"}</div>
            </button>
            <button disabled={busy} onClick={() => eng.onChoice("agg")} className="cp-glass cp-btn rounded-3xl p-4 text-left disabled:opacity-60">
              <div className="flex items-center gap-2"><Swords className="h-5 w-5 text-amber-500" /><span className="text-lg font-black text-amber-600">AGGRESSIVE</span></div>
              <div className="mt-2"><OddsBar probs={previews.agg} /></div>
              <div className="mt-2"><OddsLine probs={previews.agg} /></div>
              <div className="mt-1 text-[10px] text-amber-500">{m.userBatting ? "Go for the big shot — risk of wicket" : "Attack for wickets — but they can score"}</div>
            </button>
          </div>
        </div>
      ) : null}

      {/* commentary */}
      {commentary && <div className="cp-glass mt-3 rounded-2xl px-4 py-2.5 text-sm font-medium text-emerald-800 cp-fade">{commentary}</div>}

      {/* mini field button */}
      {canEditField && !m.awaitingOpeners && !m.awaitingBowler && !m.awaitingBatter && <FieldWidget mini fieldOut={m.field.out} fieldSpots={m.field.spots} setFieldOut={eng.setFieldOut} balls={m.balls} maxBalls={m.maxBalls || 120} onClose={() => setFieldOpen(true)} open={false} />}
      {canEditField && <FieldWidget open={fieldOpen} onClose={() => setFieldOpen(false)} fieldOut={m.field.out} fieldSpots={m.field.spots} setFieldOut={eng.setFieldOut} balls={m.balls} maxBalls={m.maxBalls || 120} />}

        {/* overlays */}
        {m.awaitingOpeners && userIsBattingNow && <OpeningPairModal team={m.battingTeamMeta} xi={m.battingXI} onConfirm={eng.chooseOpeners} />}
        {anim && <BallOverlay anim={anim} />}
        {review && <ReviewOverlay review={review} onChoose={eng.userReview} />}
        {breakInfo && <BreakOverlay info={breakInfo} userMeta={eng.match._userId === breakInfo.summary.teamId ? breakInfo.summary.meta : null} onStart={breakInfo.superStart ? eng.startSuperOver : breakInfo.superOver ? eng.startSuperSecond : eng.startSecond} />}
        {showImpact && (
          <ImpactPlayerModal
            match={m}
            bench={userBench}
            xi={userActiveXI}
            userIsBatting={userIsBattingNow}
            locked={matchActionLocked}
            onClose={() => setShowImpact(false)}
            onConfirm={(impact, replaced) => { eng.useImpactPlayer(impact, replaced); setShowImpact(false); }}
          />
        )}
        {showAutoPlay && (
          <AutoPlayModal
            onClose={() => setShowAutoPlay(false)}
            onFiveOvers={() => { setShowAutoPlay(false); eng.simRest(30); }}
            onInnings={() => { setShowAutoPlay(false); eng.simRest(); }}
          />
        )}
        {showOptions && (
          <MatchOptionsModal
            locked={matchActionLocked}
            onResume={() => setShowOptions(false)}
            onAutoPlay={() => { if (matchActionLocked) return; setShowOptions(false); setFieldOpen(false); setShowAutoPlay(true); }}
            onRestart={() => { if (matchActionLocked) return; setShowOptions(false); setFieldOpen(false); eng.restart(); }}
            onEnd={() => { if (matchActionLocked) return; setShowOptions(false); setFieldOpen(false); eng.abandonMatch(); }}
            onExit={() => { setShowOptions(false); eng.cancel(); onExit(); }}
          />
        )}
        {showCard && <Scorecard m={m} first={eng.firstInnings.current} onClose={() => setShowCard(false)} />}
        {showComm && <CommentaryModal entries={commentaryLog} current={m} onClose={() => setShowComm(false)} />}
      </Shell>
  );
}

function AutoPlayModal({ onClose, onFiveOvers, onInnings }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-950/55 p-4" onClick={onClose}>
      <div className="cp-glass w-full max-w-sm rounded-3xl p-5 cp-fade" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-600">Auto-play</div>
            <div className="text-2xl font-black text-emerald-950">Choose duration</div>
          </div>
          <button onClick={onClose} className="cp-btn rounded-full bg-white/60 p-1.5" aria-label="Close autoplay"><X className="h-4 w-4 text-emerald-800" /></button>
        </div>
        <div className="mt-4 grid gap-2">
          <button onClick={onFiveOvers} className="cp-btn flex items-center justify-between rounded-2xl bg-white/65 px-4 py-3 text-left text-sm font-extrabold text-emerald-900 hover:bg-emerald-500 hover:text-white">
            <span>Auto-play 5 overs</span>
            <Play className="h-4 w-4" />
          </button>
          <button onClick={onInnings} className="cp-btn flex items-center justify-between rounded-2xl bg-emerald-600 px-4 py-3 text-left text-sm font-extrabold text-white shadow-lg hover:bg-emerald-700">
            <span>Auto-play whole innings</span>
            <Zap className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function MatchOptionsModal({ locked, onResume, onAutoPlay, onRestart, onEnd, onExit }) {
  const blockedText = locked ? "Wait for the current ball or review to finish." : "";
  const ActionButton = ({ icon, label, onClick, tone = "emerald", disabled = false }) => {
    const active = tone === "rose"
      ? "bg-rose-500 text-white hover:bg-rose-600"
      : tone === "amber"
        ? "bg-amber-500 text-white hover:bg-amber-600"
        : "bg-white/65 text-emerald-900 hover:bg-emerald-500 hover:text-white";
    return (
      <button disabled={disabled} onClick={onClick} className={`cp-btn flex items-center gap-3 rounded-2xl px-4 py-3 text-left disabled:opacity-45 ${active}`}>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/25">{icon}</span>
        <span className="min-w-0 text-sm font-black">{label}</span>
      </button>
    );
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-950/55 p-4" onClick={onResume}>
      <div className="cp-glass w-full max-w-sm rounded-3xl p-5 cp-fade" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-600">Paused</div>
            <div className="text-2xl font-black text-emerald-950">Match options</div>
          </div>
          <button onClick={onResume} className="cp-btn rounded-full bg-white/60 p-1.5"><X className="h-4 w-4 text-emerald-800" /></button>
        </div>
        {blockedText && <div className="mt-3 rounded-2xl bg-amber-100/70 px-3 py-2 text-xs font-bold text-amber-800">{blockedText}</div>}
        <div className="mt-4 grid gap-2">
          <ActionButton icon={<Play className="h-4 w-4" />} label="Resume" onClick={onResume} />
          <ActionButton icon={<Zap className="h-4 w-4" />} label="Auto-play" onClick={onAutoPlay} disabled={locked} />
          <ActionButton icon={<RotateCcw className="h-4 w-4" />} label="Restart match" onClick={onRestart} disabled={locked} />
          <ActionButton icon={<Flag className="h-4 w-4" />} label="End match" onClick={onEnd} tone="amber" disabled={locked} />
          <ActionButton icon={<LogOut className="h-4 w-4" />} label="Exit" onClick={onExit} tone="rose" />
        </div>
      </div>
    </div>
  );
}

function ImpactPlayerModal({ match, bench, xi, userIsBatting, locked, onClose, onConfirm }) {
  const [impactName, setImpactName] = useState("");
  const [replaceName, setReplaceName] = useState("");
  const impact = bench.find((p) => p.name === impactName);
  const replaced = xi.find((p) => p.name === replaceName);
  const striker = match.batters?.[match.strikerIdx]?.name;
  const nonStriker = match.batters?.[match.nonStrikerIdx]?.name;
  const activeOverseas = overseasCount(xi);
  const impactReason = (p) => {
    if (p.ov && activeOverseas >= OVERSEAS_CAP) return `Overseas cap full (${activeOverseas}/${OVERSEAS_CAP})`;
    return "";
  };
  const blockReason = (p) => {
    if (p.impactStatus === "sub") return "Already subbed";
    if (userIsBatting && (p.name === striker || p.name === nonStriker)) return "At crease";
    if (!userIsBatting && p.name === match.bowlerName) return "Bowling now";
    return "";
  };
  const impactBlocked = impact ? impactReason(impact) : "";
  const canConfirm = !locked && impact && replaced && !impactBlocked && !blockReason(replaced);
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-emerald-950/55 p-4 pb-32" onClick={onClose}>
      <div className="cp-glass mx-auto mb-32 mt-6 w-full max-w-2xl rounded-3xl p-5 cp-fade" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-600">Impact Player</div>
            <div className="text-2xl font-black text-emerald-950">Choose substitute</div>
          </div>
          <button onClick={onClose} className="cp-btn rounded-full bg-white/60 p-1.5"><X className="h-4 w-4 text-emerald-800" /></button>
        </div>
        {locked && <div className="mt-3 rounded-2xl bg-amber-100/70 px-3 py-2 text-xs font-bold text-amber-800">Wait for the current ball or review to finish.</div>}
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div>
            <Eyebrow>Substitute bench</Eyebrow>
            <div className="mt-2 grid gap-2">
              {bench.length === 0 && <div className="rounded-2xl bg-white/55 p-3 text-sm font-bold text-emerald-700">No substitutes left.</div>}
              {bench.map((p) => {
                const reason = impactReason(p);
                const disabled = !!reason;
                return (
                <button key={p.name} disabled={disabled} onClick={() => setImpactName(p.name)} className={`cp-btn flex items-center justify-between rounded-2xl px-3 py-2 text-left disabled:opacity-45 ${impactName === p.name ? "bg-emerald-500 text-white shadow" : "bg-white/60 text-emerald-900"}`}>
                  <span>
                    <PlayerName name={p.name} ov={p.ov} size="sm" className="text-sm font-bold" />
                    {reason && <span className="mt-0.5 block text-[10px] font-bold text-rose-600">{reason}</span>}
                  </span>
                  <RolePill role={p.role} />
                </button>
                );
              })}
            </div>
          </div>
          <div>
            <Eyebrow>Replace from XI</Eyebrow>
            <div className="mt-2 grid gap-2">
              {xi.map((p) => {
                const reason = blockReason(p);
                const disabled = !!reason;
                return (
                  <button key={p.name} disabled={disabled} onClick={() => setReplaceName(p.name)} className={`cp-btn flex items-center justify-between rounded-2xl px-3 py-2 text-left disabled:opacity-45 ${replaceName === p.name ? "bg-rose-500 text-white shadow" : "bg-white/60 text-emerald-900"}`}>
                    <span>
                      <PlayerName name={p.name} ov={p.ov} size="sm" status={impactStatusFor(match, p.name)} className="text-sm font-bold" />
                      {reason && <span className="mt-0.5 block text-[10px] font-bold text-rose-600">{reason}</span>}
                    </span>
                    <RolePill role={p.role} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <div
        className="fixed bottom-0 left-0 right-0 z-[60] border-t border-white/70 bg-emerald-50/95 px-4 pt-3 shadow-[0_-12px_30px_rgba(31,80,40,0.18)] backdrop-blur-xl"
        style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 0.75rem)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto max-w-2xl">
          {impact && replaced && (
            <div className="mb-2 truncate rounded-2xl bg-white/65 px-3 py-2 text-sm font-extrabold text-emerald-900">
              {impact.name} replaces {replaced.name}
            </div>
          )}
          <button disabled={!canConfirm} onClick={() => onConfirm(impact, replaced)} className={`cp-btn w-full rounded-2xl py-3 text-base font-extrabold text-white ${canConfirm ? "bg-gradient-to-r from-emerald-500 to-green-600 shadow-lg" : "bg-emerald-300"}`}>
            Use Impact Player
          </button>
        </div>
      </div>
    </div>
  );
}

function BallOverlay({ anim }) {
  const k = anim.kind;
  return (
    <div className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center">
      {k === "OUT" && <div className="absolute inset-0 bg-rose-500" style={{ animation: "cp-flash .9s ease" }} />}
      {k === "4" && <div className="absolute h-40 w-40 rounded-full bg-emerald-400" style={{ animation: "cp-ripple .9s ease-out" }} />}
      {k === "6" && Array.from({ length: 16 }).map((_, i) => {
        const ang = (i / 16) * Math.PI * 2; const dist = 140 + Math.random() * 80;
        const colors = ["#f59e0b", "#22c55e", "#0ea5e9", "#ef4444", "#a855f7"];
        return <span key={i} className="absolute h-2.5 w-2.5 rounded-sm" style={{ background: colors[i % 5], "--dx": Math.cos(ang) * dist + "px", "--dy": Math.sin(ang) * dist + "px", "--rot": Math.random() * 720 + "deg", animation: "cp-conf 1.1s ease-out forwards" }} />;
      })}
      <div className="relative text-center" style={{ animation: "cp-pop .5s ease" }}>
        {k === "OUT" ? (
          <div>
            <div className="text-6xl font-black text-white drop-shadow-lg" style={{ WebkitTextStroke: "2px #991b1b" }}>OUT</div>
            <div className="mt-1 inline-block rounded-xl bg-white/90 px-3 py-1 text-sm font-bold text-rose-700">{anim.who} · {anim.text}</div>
          </div>
        ) : k === "6" ? <div className="text-7xl font-black text-amber-500 drop-shadow">SIX!</div>
          : k === "4" ? <div className="text-7xl font-black text-emerald-600 drop-shadow">FOUR!</div>
          : k === "0" ? <div className="text-5xl font-black text-emerald-400/80">•</div>
          : <div className="text-6xl font-black text-emerald-700">{k}</div>}
      </div>
    </div>
  );
}

function ReviewOverlay({ review, onChoose }) {
  const isBowlingReview = review.side === "bowling";
  const beforeReviews = Number.isFinite(review.reviewsLeft) ? review.reviewsLeft : REVIEWS;
  const reviewLost = review.phase === "result" && (isBowlingReview ? review.result !== "out" : review.result === "out");
  const visibleReviews = reviewLost ? Math.max(0, beforeReviews - 1) : beforeReviews;
  const reviewsText = `${visibleReviews} review${visibleReviews === 1 ? "" : "s"} left`;
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-emerald-950/55 p-4">
      <div className="cp-glass w-full max-w-sm rounded-3xl p-5 text-center cp-fade">
        {review.phase === "ask" && (
          <>
            <div className="text-lg font-extrabold text-emerald-900">{review.decision === "notout" ? "Given NOT OUT — take a review?" : "Given OUT — take a review?"}</div>
            <div className="mt-1 text-sm text-emerald-600">{isBowlingReview ? "Bowling reviews are separate for this innings." : "Batting reviews are separate for this innings."}</div>
            <div className="mt-3 inline-flex rounded-full bg-white/70 px-3 py-1 text-xs font-black text-emerald-800">{reviewsText}</div>
            <div className="mt-4 flex gap-3">
              <button onClick={() => onChoose(true)} className="cp-btn flex-1 rounded-2xl bg-emerald-600 py-3 font-extrabold text-white">Review</button>
              <button onClick={() => onChoose(false)} className="cp-btn flex-1 rounded-2xl bg-white/70 py-3 font-extrabold text-emerald-800">{review.decision === "notout" ? "Leave" : "Accept"}</button>
            </div>
          </>
        )}
        {review.phase === "track" && (
          <>
            <div className="text-sm font-bold text-emerald-700">{review.who} reviewed — checking…</div>
            <div className="mt-2 inline-flex rounded-full bg-white/70 px-3 py-1 text-xs font-black text-emerald-800">{reviewsText}</div>
            <div className="relative mx-auto mt-4 h-16 w-full overflow-hidden rounded-2xl bg-emerald-900">
              <div className="absolute top-0 bottom-0 w-1.5 rounded bg-rose-400" style={{ animation: "cp-track 1.4s ease-in-out infinite alternate" }} />
              <div className="absolute right-3 top-1/2 h-9 w-2 -translate-y-1/2 rounded bg-amber-300" />
              <div className="absolute right-3 top-1/2 h-9 w-2 -translate-y-1/2 rounded bg-amber-300" style={{ right: 14 }} />
            </div>
            <div className="mt-3 text-xs font-semibold text-emerald-400">Ball-tracking · UltraEdge</div>
          </>
        )}
        {review.phase === "result" && (
          <div style={{ animation: "cp-pop .4s ease" }}>
            <div className={`text-4xl font-black ${review.result === "out" ? "text-rose-600" : "text-emerald-600"}`}>{review.result === "out" ? "OUT" : "NOT OUT"}</div>
            <div className="mt-1 text-sm text-emerald-600">
              {isBowlingReview
                ? (review.result === "out" ? "Decision overturned — review retained!" : "Decision stays — review lost.")
                : (review.result === "out" ? "Decision stands — review lost." : "Overturned — review retained!")}
            </div>
            <div className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-black ${reviewLost ? "bg-rose-50 text-rose-700" : "bg-emerald-50 text-emerald-700"}`}>
              {reviewLost ? "Review lost" : "Review retained"} · {reviewsText}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function BreakOverlay({ info, onStart }) {
  const s = info.summary;
  const title = info.superStart ? (info.tiedSuperOver ? "Super Over tied" : "Match tied") : info.superOver ? "Super Over break" : "Innings break";
  const button = info.superStart ? `Start Super Over ${info.round || 1}` : info.superOver ? "Start chase" : "Start 2nd innings";
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-emerald-950/55 p-4">
      <div className="cp-glass w-full max-w-sm rounded-3xl p-6 text-center cp-fade">
        <Eyebrow>{title}</Eyebrow>
        <div className="mt-2 flex items-center justify-center gap-2"><Badge team={s.meta} /><div className="text-3xl font-black text-emerald-950 cp-tab">{s.runs}/{s.wkts}</div></div>
        <div className="text-sm font-semibold text-emerald-600 cp-tab">{s.overs} overs</div>
        {info.superStart ? (
          <div className="mt-4 rounded-2xl bg-amber-500 px-4 py-3 text-white">
            <div className="text-[11px] font-bold uppercase tracking-wider opacity-90">Decider</div>
            <div className="text-xl font-black">1 over · 2 wickets</div>
          </div>
        ) : (
          <div className="mt-4 rounded-2xl bg-emerald-600 px-4 py-3 text-white">
            <div className="text-[11px] font-bold uppercase tracking-wider opacity-90">Target to win</div>
            <div className="text-2xl font-black cp-tab">{s.runs + 1}</div>
            <div className="text-xs opacity-90">in {info.superOver ? "1 over" : `${totalOvers(s.maxBalls || 120)} overs`}</div>
            {s.rainAffected && <div className="mt-1 text-[11px] font-semibold opacity-90">{matchConditionsText(s.maxBalls || 120)}</div>}
          </div>
        )}
        <button onClick={onStart} className="cp-btn mt-4 w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 py-3 font-extrabold text-white shadow-lg">{button}</button>
      </div>
    </div>
  );
}

/* ====================== scorecard ======================================== */
const playerListStatus = (m, p) => p?.impactStatus || impactStatusFor(m, p?.name);
const uniqueRosterPlayers = (players = []) => {
  const seen = new Set();
  return players.filter(Boolean).filter((p) => {
    const key = playerKey(p.name);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};
function RosterPlayerList({ title, players, m, teamId, onPhotoClick, empty = "No players" }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <div className="text-[11px] font-black uppercase tracking-[0.16em] text-emerald-600">{title}</div>
        <div className="rounded-full bg-white/60 px-2 py-0.5 text-[10px] font-black text-emerald-700">{players.length}</div>
      </div>
      <div className="grid gap-1.5">
        {players.length === 0 && <div className="rounded-xl bg-white/55 px-3 py-2 text-xs font-bold text-emerald-600">{empty}</div>}
        {players.map((p, idx) => (
          <div key={`${title}-${p.name}`} className="flex items-center justify-between gap-2 rounded-xl bg-white/55 px-3 py-2">
            <div className="min-w-0">
              <PlayerName name={p.name} ov={p.ov} size="sm" status={playerListStatus(m, p)} captain={isCaptainFor(m, teamId, p.name)} onPhotoClick={onPhotoClick} className="text-sm font-bold text-emerald-950" />
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <RolePill role={p.role} />
              <span className="w-5 text-right text-[10px] font-black text-emerald-400">{idx + 1}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
function ScorecardTeams({ m, onPhotoClick }) {
  const metas = uniqueRosterPlayers([m._firstMeta, m._secondMeta, m.battingTeamMeta, m.bowlingTeamMeta]);
  const activeXiFor = (teamId) => {
    if (m.battingTeamMeta?.id === teamId) return m.battingXI || [];
    if (m.bowlingTeamMeta?.id === teamId) return m.bowlingXI || [];
    if (m._firstMeta?.id === teamId) return m._firstXI || [];
    if (m._secondMeta?.id === teamId) return m._secondXI || [];
    return [];
  };
  return (
    <div className="mt-4 grid gap-4">
      {metas.map((meta) => {
        const xi = activeXiFor(meta.id);
        const impactEntry = m.impactsByTeam?.[meta.id];
        const subs = uniqueRosterPlayers([impactEntry?.in, ...teamSubsFor(m, meta.id)]);
        const squad = uniqueRosterPlayers([...(meta.squad || []), ...xi, ...subs, impactEntry?.out]);
        return (
          <div key={meta.id} className="rounded-2xl bg-white/45 p-3">
            <div className="flex items-center gap-2">
              <Badge team={meta} size="sm" />
              <div className="min-w-0">
                <div className="truncate text-sm font-black text-emerald-950">{meta.name}</div>
                <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-500">{meta.short} team list</div>
              </div>
            </div>
            <div className="mt-3 grid gap-4 lg:grid-cols-2">
              <RosterPlayerList title="Playing XI" players={xi} m={m} teamId={meta.id} onPhotoClick={onPhotoClick} />
              <RosterPlayerList title="Substitutes" players={subs} m={m} teamId={meta.id} onPhotoClick={onPhotoClick} empty="No substitutes selected" />
            </div>
            <div className="mt-4">
              <RosterPlayerList title="Whole squad" players={squad} m={m} teamId={meta.id} onPhotoClick={onPhotoClick} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
function Scorecard({ m, first, onClose }) {
  const [photoName, setPhotoName] = useState(null);
  const [tab, setTab] = useState("score");
  const innings = [];
  if (first) innings.push({ label: "1st innings", ...first });
  innings.push({ label: m.superOver ? `Super Over ${m.superRound || 1} (live)` : m.innings === 1 ? "1st innings (live)" : "2nd innings (live)", meta: m.battingTeamMeta, runs: m.runs, wkts: m.wkts, overs: oversStr(m.balls), batters: m.batters, bowlers: m.bowlers, fow: m.fow });
  const shown = first && m.innings === 2 ? innings : [innings[innings.length - 1]];
  return (
    <div className="fixed inset-0 z-40 overflow-y-auto bg-emerald-950/55 p-4" onClick={onClose}>
      <div className="cp-glass mx-auto my-6 w-full max-w-2xl rounded-3xl p-5 cp-fade" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between"><div className="text-xl font-extrabold text-emerald-900">Scorecard</div><button onClick={onClose} className="cp-btn rounded-full bg-white/60 p-1.5"><X className="h-4 w-4 text-emerald-800" /></button></div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button type="button" onClick={() => setTab("score")} className={`cp-btn inline-flex items-center justify-center gap-2 rounded-2xl px-3 py-2 text-sm font-black ${tab === "score" ? "bg-emerald-600 text-white shadow" : "bg-white/65 text-emerald-800"}`}>
            <ListOrdered className="h-4 w-4" />
            Score
          </button>
          <button type="button" onClick={() => setTab("teams")} className={`cp-btn inline-flex items-center justify-center gap-2 rounded-2xl px-3 py-2 text-sm font-black ${tab === "teams" ? "bg-emerald-600 text-white shadow" : "bg-white/65 text-emerald-800"}`}>
            <Swords className="h-4 w-4" />
            Teams
          </button>
        </div>
        {tab === "score" && shown.map((inn, idx) => (
          <div key={idx} className="mt-4">
            <div className="flex items-center gap-2"><Badge team={inn.meta} size="sm" /><span className="font-extrabold text-emerald-900">{inn.runs}/{inn.wkts}</span><span className="text-sm text-emerald-500">({inn.overs})</span><span className="ml-auto text-[11px] font-bold uppercase tracking-wider text-emerald-500">{inn.label}</span></div>
            <table className="mt-2 w-full text-left text-[13px]">
              <thead className="text-[10px] uppercase tracking-wider text-emerald-500"><tr><th className="py-1">Batter</th><th></th><th className="text-right">R</th><th className="text-right">B</th><th className="text-right">4s</th><th className="text-right">6s</th><th className="text-right">SR</th></tr></thead>
              <tbody>
                {inn.batters.filter((b) => b.b > 0 || b.out || impactStatusFor(m, b.name)).map((b) => (
                  <tr key={b.name} className="border-t border-white/40">
                    <td className="py-1 font-semibold text-emerald-900"><PlayerName name={b.name} ov={b.ov} size="sm" status={impactStatusFor(m, b.name)} captain={isCaptainFor(m, inn.meta?.id, b.name)} onPhotoClick={setPhotoName} /></td>
                    <td className="text-[10px] text-emerald-400">{b.out ? b.how : "not out"}</td>
                    <td className="text-right font-bold cp-tab">{b.r}</td><td className="text-right cp-tab">{b.b}</td>
                    <td className="text-right cp-tab">{b.f4}</td><td className="text-right cp-tab">{b.f6}</td>
                    <td className="text-right cp-tab">{b.b > 0 ? ((b.r / b.b) * 100).toFixed(0) : "0"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-emerald-500">Bowling</div>
            <table className="w-full text-left text-[13px]">
              <thead className="text-[10px] uppercase tracking-wider text-emerald-500"><tr><th className="py-1">Bowler</th><th className="text-right">O</th><th className="text-right">R</th><th className="text-right">W</th><th className="text-right">Econ</th></tr></thead>
              <tbody>
                {Object.values(inn.bowlers).filter((b) => b.balls > 0).map((b) => (
                  <tr key={b.name} className="border-t border-white/40">
                    <td className="py-1 font-semibold text-emerald-900"><PlayerName name={b.name} size="sm" status={impactStatusFor(m, b.name)} onPhotoClick={setPhotoName} /></td>
                    <td className="text-right cp-tab">{oversStr(b.balls)}</td><td className="text-right cp-tab">{b.r}</td>
                    <td className="text-right font-bold cp-tab">{b.w}</td><td className="text-right cp-tab">{b.balls > 0 ? (b.r / (b.balls / 6)).toFixed(1) : "0"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
        {tab === "teams" && <ScorecardTeams m={m} onPhotoClick={setPhotoName} />}
        {photoName && <PlayerPhotoModal name={photoName} onClose={() => setPhotoName(null)} />}
      </div>
    </div>
  );
}

function CommentaryModal({ entries, current, onClose }) {
  const [photoName, setPhotoName] = useState(null);
  const currentKey = current.superOver
    ? `so-${current.superRound || 1}-${current.target == null ? 1 : 2}-${current.battingTeamMeta.id}`
    : `inn-${current.innings}-${current.battingTeamMeta.id}`;
  const groups = useMemo(() => {
    const map = new Map();
    entries.forEach((e) => {
      if (!map.has(e.key)) {
        const label = e.superOver
          ? `SO ${e.superRound}: ${e.teamShort} batting`
          : `${e.innings === 1 ? "1st" : "2nd"} innings: ${e.teamShort} batting`;
        map.set(e.key, { key: e.key, label, teamId: e.teamId, entries: [] });
      }
      map.get(e.key).entries.push(e);
    });
    return Array.from(map.values());
  }, [entries]);
  const [selected, setSelected] = useState(currentKey);
  useEffect(() => {
    if (!groups.length) return;
    if (!groups.some((g) => g.key === selected)) {
      setSelected(groups.some((g) => g.key === currentKey) ? currentKey : groups[0].key);
    }
  }, [groups, selected, currentKey]);
  const active = groups.find((g) => g.key === selected) || groups[0];

  return (
    <div className="fixed inset-0 z-40 overflow-y-auto bg-emerald-950/55 p-4" onClick={onClose}>
      <div className="cp-glass mx-auto my-6 w-full max-w-2xl rounded-3xl p-5 cp-fade" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <div className="text-xl font-extrabold text-emerald-900">Commentary</div>
          <button onClick={onClose} className="cp-btn rounded-full bg-white/60 p-1.5"><X className="h-4 w-4 text-emerald-800" /></button>
        </div>
        {groups.length ? (
          <>
            <div className="mt-3 flex flex-wrap gap-2">
              {groups.map((g) => {
                const t = teamById(g.teamId);
                return (
                  <button key={g.key} onClick={() => setSelected(g.key)} className={`cp-btn flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold ${active?.key === g.key ? "bg-emerald-600 text-white" : "bg-white/60 text-emerald-800"}`}>
                    {t && <Badge team={t} size="sm" />}
                    <span>{g.label}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-4 max-h-[60vh] overflow-y-auto rounded-2xl bg-white/45 p-2">
              {active.entries.map((e, i) => (
                <div key={`${e.key}-${i}`} className="flex gap-3 border-b border-white/50 px-2 py-2 last:border-b-0">
                  <div className="w-12 shrink-0 text-right text-xs font-extrabold text-emerald-600 cp-tab">{e.ball}</div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-bold text-emerald-900">
                      <span className="rounded-full bg-white/70 px-2 py-0.5 cp-tab">{e.score}</span>
                      <PlayerName name={e.batter} size="sm" onPhotoClick={setPhotoName} />
                      <span className="text-emerald-500">vs</span>
                      <PlayerName name={e.bowler} size="sm" onPhotoClick={setPhotoName} />
                      <span className={`ml-auto rounded-full px-2 py-0.5 text-[10px] ${e.event === "W" ? "bg-rose-100 text-rose-700" : e.event === "4" || e.event === "6" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-700"}`}>{e.event}</span>
                    </div>
                    <div className="mt-1 text-sm font-medium text-emerald-800">{e.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="mt-4 rounded-2xl bg-white/50 p-4 text-sm font-semibold text-emerald-700">No commentary yet. Play a ball and it will appear here.</div>
        )}
        {photoName && <PlayerPhotoModal name={photoName} onClose={() => setPhotoName(null)} />}
      </div>
    </div>
  );
}

/* ====================== result =========================================== */
function ResultScreen({ result, onContinue, label }) {
  const w = result.winnerId ? teamById(result.winnerId) : null;
  const lastSuper = result.superOvers && result.superOvers[result.superOvers.length - 1];
  const innings = [result.i1, result.i2].filter(Boolean);
  const titleClass = result.abandoned ? "text-amber-600" : result.userWon ? "text-emerald-600" : result.tie ? "text-amber-600" : "text-rose-500";
  const titleText = result.abandoned ? "Match abandoned" : result.tie ? "Match tied!" : result.userWon ? "You won! 🏆" : "You lost";
  return (
    <Shell>
      <div className="flex min-h-[78vh] flex-col items-center justify-center text-center cp-fade">
        <div className={`text-2xl font-black ${titleClass}`}>{titleText}</div>
        {result.abandoned && <div className="mt-1 text-sm font-bold text-emerald-700">No result at the current score.</div>}
        {w && <div className="mt-2 flex items-center gap-2"><Badge team={w} size="lg" /><span className="text-lg font-bold text-emerald-900">{w.name} win by {result.margin}</span></div>}
        <div className="mt-5 grid w-full max-w-md gap-2">
          {innings.map((inn, i) => { const t = teamById(inn.teamId); return (
            <div key={i} className="cp-glass flex items-center gap-2 rounded-2xl px-4 py-3">
              <Badge team={t} size="sm" /><span className="font-bold text-emerald-900">{t.short}</span>
              <span className="ml-auto text-xl font-black text-emerald-950 cp-tab">{inn.runs}/{inn.wkts}</span>
              <span className="text-sm text-emerald-500 cp-tab">({inn.overs})</span>
            </div>
          ); })}
        </div>
        {lastSuper && (
          <div className="cp-glass mt-3 w-full max-w-md rounded-2xl px-4 py-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-500">Super Over</div>
            {[lastSuper.i1, lastSuper.i2].map((inn, i) => { const t = teamById(inn.teamId); return (
              <div key={i} className="mt-1 flex items-center gap-2">
                <Badge team={t} size="sm" /><span className="font-bold text-emerald-900">{t.short}</span>
                <span className="ml-auto text-lg font-black text-emerald-950 cp-tab">{inn.runs}/{inn.wkts}</span>
                <span className="text-sm text-emerald-500 cp-tab">({inn.overs})</span>
              </div>
            ); })}
          </div>
        )}
        <button onClick={onContinue} className="cp-btn mt-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 px-8 py-3 text-base font-extrabold text-white shadow-lg">{label}</button>
      </div>
    </Shell>
  );
}

/* ====================== points table ===================================== */
function PointsTable({ table, userId, onBack, title }) {
  const rows = sortedTable(table);
  return (
    <Shell>
      <div className="flex items-center gap-3 cp-fade">
        <button onClick={onBack} className="cp-glass cp-btn rounded-xl p-2"><ArrowLeft className="h-5 w-5 text-emerald-800" /></button>
        <div><Eyebrow>Standings</Eyebrow><div className="text-2xl font-extrabold text-emerald-900">{title || "Points Table"}</div></div>
      </div>
      <div className="cp-glass mt-4 overflow-hidden rounded-3xl">
        <table className="w-full text-left text-sm">
          <thead className="bg-emerald-500/10 text-[10px] uppercase tracking-wider text-emerald-600"><tr><th className="p-3">#</th><th>Team</th><th className="text-center">P</th><th className="text-center">W</th><th className="text-center">L</th><th className="text-center">Pts</th><th className="text-center">NRR</th></tr></thead>
          <tbody>
            {rows.map((r, i) => { const t = teamById(r.id); const me = r.id === userId; const q = i < 4; return (
              <tr key={r.id} className={`border-t border-white/40 ${me ? "bg-emerald-400/20 cp-userrow" : ""}`}>
                <td className="p-3"><span className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-extrabold ${q ? "bg-emerald-500 text-white" : "bg-emerald-100 text-emerald-600"}`}>{i + 1}</span></td>
                <td><span className="flex items-center gap-2 font-bold text-emerald-900"><Badge team={t} size="sm" />{t.short}{me ? " (you)" : ""}</span></td>
                <td className="text-center cp-tab">{r.P}</td><td className="text-center cp-tab">{r.W}</td><td className="text-center cp-tab">{r.L}</td>
                <td className="text-center font-extrabold cp-tab text-emerald-800">{r.pts}</td>
                <td className={`text-center cp-tab ${nrr(r) >= 0 ? "text-emerald-600" : "text-rose-500"}`}>{nrr(r) >= 0 ? "+" : ""}{nrr(r).toFixed(2)}</td>
              </tr>
            ); })}
          </tbody>
        </table>
      </div>
      <div className="mt-2 text-center text-[11px] text-emerald-500">Top 4 (green) qualify for the playoffs · Win = 2 pts · tied matches use a Super Over</div>
    </Shell>
  );
}

/* ====================== tournament hub =================================== */
function TournamentHub({ tour, userId, onPlay, onAutoPlay, onTable, onHome }) {
  const r = tour.roundIdx;
  const userMeta = teamById(userId);
  let oppId = null;
  if (r < tour.schedule.length) { const pair = tour.schedule[r].find((pr) => pr.includes(userId)); oppId = pair ? pair.find((x) => x !== userId) : null; }
  const standing = sortedTable(tour.table).findIndex((x) => x.id === userId) + 1;
  return (
    <Shell>
      <div className="flex items-center gap-3 cp-fade">
        <button onClick={onHome} className="cp-glass cp-btn rounded-xl p-2"><HomeIcon className="h-5 w-5 text-emerald-800" /></button>
        <Badge team={userMeta} />
        <div><Eyebrow>Your campaign</Eyebrow><div className="text-2xl font-extrabold text-emerald-900">{userMeta.name}</div></div>
        <div className="ml-auto flex gap-2">
          {r < tour.schedule.length && <button onClick={onAutoPlay} className="cp-glass cp-btn flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-emerald-800"><Play className="h-4 w-4" /> Auto-play league</button>}
          <button onClick={onTable} className="cp-glass cp-btn flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-emerald-800"><BarChart3 className="h-4 w-4" /> Table</button>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="cp-glass rounded-2xl p-4 text-center"><div className="text-3xl font-black text-emerald-900 cp-tab">{r}/14</div><div className="text-xs text-emerald-600">League games played</div></div>
        <div className="cp-glass rounded-2xl p-4 text-center"><div className="text-3xl font-black text-emerald-900 cp-tab">{tour.table[userId].W}</div><div className="text-xs text-emerald-600">Wins</div></div>
        <div className="cp-glass rounded-2xl p-4 text-center"><div className="text-3xl font-black text-emerald-900 cp-tab">#{standing}</div><div className="text-xs text-emerald-600">Current rank</div></div>
      </div>

      {oppId ? (
        <div className="cp-glass mt-4 rounded-3xl p-5 text-center cp-fade">
          <Eyebrow>Next league match · Game {r + 1}</Eyebrow>
          <div className="mt-3 flex items-center justify-center gap-4">
            <div className="flex flex-col items-center gap-1"><Badge team={userMeta} size="lg" /><span className="text-xs font-bold text-emerald-700">{userMeta.short}</span></div>
            <span className="text-lg font-black text-emerald-400">VS</span>
            <div className="flex flex-col items-center gap-1"><Badge team={teamById(oppId)} size="lg" /><span className="text-xs font-bold text-emerald-700">{teamById(oppId).short}</span></div>
          </div>
          <button onClick={() => onPlay(oppId)} className="cp-btn mt-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 px-8 py-3 text-base font-extrabold text-white shadow-lg">Play match</button>
        </div>
      ) : (
        <div className="cp-glass mt-4 rounded-3xl p-6 text-center cp-fade">
          <Trophy className="mx-auto h-10 w-10 text-amber-500" />
          <div className="mt-2 text-xl font-extrabold text-emerald-900">League stage complete!</div>
          <button onClick={() => onPlay(null)} className="cp-btn mt-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 px-8 py-3 font-extrabold text-white shadow-lg">Go to Playoffs</button>
        </div>
      )}
    </Shell>
  );
}

/* ====================== playoffs ========================================= */
const STAGE_NAMES = { q1: "Qualifier 1", elim: "Eliminator", q2: "Qualifier 2", final: "Final" };
function Playoffs({ po, userId, onPlay, onSim, onHome }) {
  const Box = ({ label, a, b, winner, current }) => (
    <div className={`cp-glass rounded-2xl p-3 ${current ? "ring-2 ring-emerald-500 cp-userrow" : ""}`}>
      <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-500">{label}</div>
      {[a, b].map((id, i) => { const t = id ? teamById(id) : null; const win = winner && winner === id; return (
        <div key={i} className={`mt-1.5 flex items-center gap-2 rounded-xl px-2 py-1.5 ${win ? "bg-emerald-500 text-white" : "bg-white/50"}`}>
          {t ? <><Badge team={t} size="sm" /><span className="text-sm font-bold">{t.short}</span>{win && <Check className="ml-auto h-4 w-4" />}</> : <span className="text-sm text-emerald-400">TBD</span>}
        </div>
      ); })}
    </div>
  );
  const cur = po[po.step];
  const userIn = cur && (cur.a === userId || cur.b === userId);
  return (
    <Shell>
      <div className="flex items-center gap-3 cp-fade">
        <button onClick={onHome} className="cp-glass cp-btn rounded-xl p-2"><HomeIcon className="h-5 w-5 text-emerald-800" /></button>
        <div><Eyebrow>The business end</Eyebrow><div className="text-2xl font-extrabold text-emerald-900">Playoffs</div></div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Box label={STAGE_NAMES.q1 + " · winner → Final"} a={po.q1.a} b={po.q1.b} winner={po.q1.winner} current={po.step === "q1"} />
        <Box label={STAGE_NAMES.elim + " · loser out"} a={po.elim.a} b={po.elim.b} winner={po.elim.winner} current={po.step === "elim"} />
        <Box label={STAGE_NAMES.q2 + " · loser Q1 vs winner Elim"} a={po.q2.a} b={po.q2.b} winner={po.q2.winner} current={po.step === "q2"} />
        <Box label={STAGE_NAMES.final} a={po.final.a} b={po.final.b} winner={po.final.winner} current={po.step === "final"} />
      </div>
      {po.step !== "done" && cur && cur.a && cur.b && (
        <div className="mt-5 text-center cp-fade">
          <div className="text-sm font-bold text-emerald-700">{STAGE_NAMES[po.step]}: {teamById(cur.a).short} vs {teamById(cur.b).short}</div>
          {userIn ? (
            <button onClick={() => onPlay(po.step)} className="cp-btn mt-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 px-8 py-3 font-extrabold text-white shadow-lg">Play {STAGE_NAMES[po.step]}</button>
          ) : (
            <button onClick={() => onSim(po.step)} className="cp-btn mt-3 rounded-2xl bg-emerald-600 px-8 py-3 font-extrabold text-white shadow-lg">Simulate {STAGE_NAMES[po.step]}</button>
          )}
        </div>
      )}
    </Shell>
  );
}
function Champion({ id, userId, onHome }) {
  const t = teamById(id);
  const won = id === userId;
  return (
    <Shell>
      <div className="relative flex min-h-[80vh] flex-col items-center justify-center text-center cp-fade">
        {won && Array.from({ length: 24 }).map((_, i) => { const ang = (i / 24) * Math.PI * 2; const d = 200 + Math.random() * 120; const c = ["#f59e0b", "#22c55e", "#0ea5e9", "#ef4444", "#a855f7"]; return <span key={i} className="pointer-events-none absolute h-3 w-3 rounded-sm" style={{ background: c[i % 5], "--dx": Math.cos(ang) * d + "px", "--dy": Math.sin(ang) * d + "px", "--rot": Math.random() * 720 + "deg", animation: "cp-conf 1.6s ease-out forwards" }} />; })}
        <Trophy className="h-20 w-20 text-amber-500" style={{ animation: "cp-pop .6s ease" }} />
        <div className="mt-3 text-sm font-bold uppercase tracking-[0.25em] text-emerald-600">Champions</div>
        <div className="mt-2 flex items-center gap-3"><Badge team={t} size="lg" /><span className="text-3xl font-black text-emerald-950">{t.name}</span></div>
        <div className="mt-3 text-lg font-bold text-emerald-700">{won ? "You lifted the trophy! 🎉" : "Better luck next season."}</div>
        <button onClick={onHome} className="cp-btn mt-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 px-8 py-3 font-extrabold text-white shadow-lg">Back to Home</button>
      </div>
    </Shell>
  );
}

/* ====================== settings ========================================= */
function SettingsModal({ settings, setSettings, onClose }) {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-emerald-950/50 p-4" onClick={onClose}>
      <div className="cp-glass mx-auto my-6 w-full max-w-sm rounded-3xl p-5 cp-fade" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between"><div className="text-xl font-extrabold text-emerald-900">Settings</div><button onClick={onClose} className="cp-btn rounded-full bg-white/60 p-1.5"><X className="h-4 w-4 text-emerald-800" /></button></div>
        <div className="mt-4">
          <div className="flex items-center gap-2 text-sm font-bold text-emerald-800"><Languages className="h-4 w-4" /> Commentary language</div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button onClick={() => setSettings((s) => ({ ...s, lang: "en" }))} className={`cp-btn rounded-xl py-2.5 text-sm font-bold ${settings.lang === "en" ? "bg-emerald-600 text-white" : "bg-white/60 text-emerald-800"}`}>English</button>
            <button onClick={() => setSettings((s) => ({ ...s, lang: "hi" }))} className={`cp-btn rounded-xl py-2.5 text-sm font-bold ${settings.lang === "hi" ? "bg-emerald-600 text-white" : "bg-white/60 text-emerald-800"}`}>हिन्दी</button>
          </div>
        </div>
        <div className="mt-4">
          <div className="flex items-center gap-2 text-sm font-bold text-emerald-800"><Target className="h-4 w-4" /> Difficulty</div>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {[
              ["easy", "Easy"],
              ["normal", "Normal"],
              ["hard", "Hard"],
            ].map(([id, label]) => (
              <button key={id} onClick={() => setSettings((s) => ({ ...s, difficulty: id }))} className={`cp-btn rounded-xl py-2.5 text-sm font-bold ${settings.difficulty === id ? "bg-emerald-600 text-white" : "bg-white/60 text-emerald-800"}`}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-bold text-emerald-800">{settings.sound ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />} Sound effects</div>
          <button onClick={() => setSettings((s) => ({ ...s, sound: !s.sound }))} className={`cp-btn h-7 w-12 rounded-full p-0.5 ${settings.sound ? "bg-emerald-500" : "bg-emerald-200"}`}>
            <span className={`block h-6 w-6 rounded-full bg-white shadow transition-transform ${settings.sound ? "translate-x-5" : ""}`} />
          </button>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-bold text-emerald-800">{settings.voice ? <AudioLines className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />} Voice commentary</div>
          <button onClick={() => setSettings((s) => ({ ...s, voice: !s.voice }))} className={`cp-btn h-7 w-12 rounded-full p-0.5 ${settings.voice ? "bg-emerald-500" : "bg-emerald-200"}`}>
            <span className={`block h-6 w-6 rounded-full bg-white shadow transition-transform ${settings.voice ? "translate-x-5" : ""}`} />
          </button>
        </div>
        {settings.voice && (
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button onClick={() => setSettings((s) => ({ ...s, voicePack: "piperHindi", lang: "hi" }))} className={`cp-btn rounded-xl py-2.5 text-sm font-bold ${settings.voicePack !== "browser" ? "bg-emerald-600 text-white" : "bg-white/60 text-emerald-800"}`}>Piper Hindi</button>
            <button onClick={() => setSettings((s) => ({ ...s, voicePack: "browser" }))} className={`cp-btn rounded-xl py-2.5 text-sm font-bold ${settings.voicePack === "browser" ? "bg-emerald-600 text-white" : "bg-white/60 text-emerald-800"}`}>Browser</button>
          </div>
        )}
      </div>
    </div>
  );
}

/* =============================== APP ===================================== */
export default function App() {
  const [screen, setScreen] = useState("loading");
  const [settings, setSettings] = useState({ lang: "hi", sound: true, voice: true, voicePack: "piperHindi", difficulty: "normal" });
  const [showSettings, setShowSettings] = useState(false);
  const [mode, setMode] = useState(null);
  const [userId, setUserId] = useState(null);
  const [oppId, setOppId] = useState(null);
  const [userXI, setUserXI] = useState(null);
  const [userSubs, setUserSubs] = useState([]);
  const [userCaptain, setUserCaptain] = useState(null);
  const [oppXI, setOppXI] = useState(null);
  const [oppCaptain, setOppCaptain] = useState(null);
  const [xiStep, setXiStep] = useState("user"); // user | opp
  const [auctionType, setAuctionType] = useState(null);
  const [auctionSquads, setAuctionSquads] = useState(null);
  const [tour, setTour] = useState(null);
  const [matchCtx, setMatchCtx] = useState(null); // {kind:'single'|'league'|'playoff', stage}
  const [result, setResult] = useState(null);
  const [battingFirstId, setBattingFirstId] = useState(null);
  const tossInfoRef = useRef("");

  const eng = useMatch({
    lang: settings.lang, sound: settings.sound, voice: settings.voice, voicePack: settings.voicePack, difficulty: settings.difficulty,
    onFinish: (res) => { handleFinish(res); },
  });

  useEffect(() => {
    if (settings.voice && settings.voicePack !== "browser") preloadVoicePack(settings.voicePack);
  }, [settings.voice, settings.voicePack]);

  /* ---- routing helpers ---- */
  const goHome = () => { setMode(null); setUserId(null); setOppId(null); setUserXI(null); setUserSubs([]); setUserCaptain(null); setOppXI(null); setOppCaptain(null); setAuctionType(null); setAuctionSquads(null); setTour(null); setMatchCtx(null); setResult(null); setScreen("home"); };

  const teamMetaFor = (id) => {
    const base = teamById(id);
    if (!base) return null;
    return auctionSquads?.[id] ? { ...base, squad: auctionSquads[id] } : base;
  };
  const squadForTeam = (id) => teamMetaFor(id)?.squad || [];

  const onMode = (m) => { setAuctionSquads(null); setMode(m); setScreen(m === "auction" ? "auction-type" : "team"); };

  const onAuctionType = (type) => {
    setAuctionType(type);
    setScreen("team");
  };

  const onTeamDone = (uId, oId) => {
    setUserId(uId); setOppId(oId);
    setUserXI(null);
    setUserSubs([]);
    setUserCaptain(null);
    setOppXI(null);
    setOppCaptain(null);
    setBattingFirstId(null);
    if (mode === "auction") { setScreen("auction-retain"); return; }
    if (mode === "tournament") {
      const sched = makeSchedule();
      setTour({ schedule: sched, roundIdx: 0, table: emptyTable(), playoffs: null });
      setScreen("hub");
      return;
    }
    setXiStep("user"); setScreen("toss");
  };

  const startAuctionTournament = (auctionTeams) => {
    const squads = buildAuctionTournamentSquads(JSON.parse(JSON.stringify(auctionTeams || {})));
    setAuctionSquads(squads);
    setMode("tournament");
    setAuctionType(null);
    setOppId(null);
    setUserXI(null);
    setUserSubs([]);
    setUserCaptain(null);
    setOppXI(null);
    setOppCaptain(null);
    setMatchCtx(null);
    setResult(null);
    setTour({ schedule: makeSchedule(), roundIdx: 0, table: emptyTable(), playoffs: null, auctionBased: true });
    setScreen("hub");
  };

  const startSelectedMatch = (selectedUserXI, selectedUserSubs = [], selectedOppXI = null, selectedUserCaptain = null, selectedOppCaptain = null) => {
    if (!battingFirstId) { setScreen("toss"); return; }
    const userMeta = teamMetaFor(userId), oppMeta = teamMetaFor(oppId);
    if (!userMeta || !oppMeta || !selectedUserXI?.length) return;
    const oXI = selectedOppXI || autoPickXI(squadForTeam(oppId));
    const uCaptain = selectedUserCaptain || selectedUserXI?.[0]?.name || null;
    const oCaptain = selectedOppCaptain || oXI?.[0]?.name || null;
    setUserXI(selectedUserXI);
    setUserSubs(selectedUserSubs);
    setUserCaptain(uCaptain);
    setOppXI(oXI);
    setOppCaptain(oCaptain);
    eng.start({
      userMeta,
      oppMeta,
      userXI: selectedUserXI,
      userSubs: selectedUserSubs,
      userCaptain: uCaptain,
      oppXI: oXI,
      oppSubs: autoPickSubs(oppMeta.squad, oXI),
      oppCaptain: oCaptain,
      captainsByTeam: { [userMeta.id]: uCaptain, [oppMeta.id]: oCaptain },
      battingFirstId,
    });
    setScreen("match");
  };

  const onXIConfirm = (chosen, captain, subs = []) => {
    if (mode === "single") {
      if (xiStep === "user") { setUserXI(chosen); setUserSubs(subs); setUserCaptain(captain); setXiStep("opp"); }
      else {
        if (!userXI?.length) { setXiStep("user"); return; }
        startSelectedMatch(userXI, userSubs, chosen, userCaptain, captain);
      }
    } else {
      setUserXI(chosen);
      setUserSubs(subs);
      setUserCaptain(captain);
      if (!matchCtx || !oppId) { setScreen("hub"); return; }
      if (matchCtx.kind === "league") {
        setTour((prev) => {
          const t = JSON.parse(JSON.stringify(prev));
          const round = t.schedule[t.roundIdx];
          let table = t.table;
          for (const pair of round) {
            if (pair.includes(userId)) continue;
            table = applySimPair(table, pair[0], pair[1]);
          }
          t.table = table;
          return t;
        });
      }
      startSelectedMatch(chosen, subs, null, captain);
    }
  };

  const launchMatch = (oId, kind, stage) => {
    setOppId(oId);
    setMatchCtx({ kind, stage });
    if (mode === "tournament") {
      setUserXI(null);
      setUserSubs([]);
      setUserCaptain(null);
      setOppXI(null);
      setOppCaptain(null);
      setBattingFirstId(null);
      setScreen("toss");
      return;
    }
    setScreen("toss");
  };

	  const onToss = (battingFirst, info) => {
	    setBattingFirstId(battingFirst);
	    tossInfoRef.current = info;
	    setUserXI(null);
	    setUserSubs([]);
	    setUserCaptain(null);
	    setOppXI(null);
	    setOppCaptain(null);
	    setXiStep("user");
	    setScreen("xi");
	  };

	  /* ---- finish handling ---- */
	  function handleFinish(res) {
	    const tournamentEndWin = res.abandoned && matchCtx && matchCtx.kind !== "single";
	    const shownResult = tournamentEndWin
	      ? { ...res, winnerId: oppId, margin: "walkover", userWon: false, tie: false, abandoned: false }
	      : res;
	    setResult(shownResult);
	    if (!matchCtx || matchCtx.kind === "single") { setScreen("result"); return; }
	    if (matchCtx.kind === "league") {
	      // apply user result + advance round, also auto-sim other matches of this round already applied at play time
	      setTour((prev) => {
	        const t = JSON.parse(JSON.stringify(prev));
	        const ot = res.abandoned
	          ? applyTableWinNoNrr(t.table, userId, oppId, oppId)
	          : applyResult(t.table, res.i1.teamId, res.i2.teamId, res.i1.runs, res.i1.oversUsed, res.i2.runs, res.i2.oversUsed, res.winnerId);
	        t.table = ot; t.roundIdx = prev.roundIdx + 1;
	        return t;
	      });
	      setScreen("result");
	    } else if (matchCtx.kind === "playoff") {
	      advancePlayoff(matchCtx.stage, res.abandoned ? oppId : res.winnerId);
	      setScreen("result");
	    }
	  }

  /* ---- tournament: play next league match ---- */
  const applySimPair = (table, aId, bId) => {
    const aXI = autoPickXI(squadForTeam(aId)), bXI = autoPickXI(squadForTeam(bId));
    const sim = simMatch(aXI, bXI);
    const winnerId = sim.winner === "a" ? aId : sim.winner === "b" ? bId : null;
    return applyResult(table, aId, bId, sim.i1.runs, sim.i1.oversUsed, sim.i2.runs, sim.i2.oversUsed, winnerId);
  };

  const playLeague = (oId) => {
    if (oId == null) { startPlayoffs(); return; }
    launchMatch(oId, "league");
  };

  const autoPlayLeague = () => {
    setTour((prev) => {
      const t = JSON.parse(JSON.stringify(prev));
      let table = t.table;
      for (let r = t.roundIdx; r < t.schedule.length; r++) {
        for (const pair of t.schedule[r]) table = applySimPair(table, pair[0], pair[1]);
      }
      t.table = table;
      t.roundIdx = t.schedule.length;
      return t;
    });
    setScreen("hub");
  };

  /* ---- playoffs ---- */
  const startPlayoffs = () => {
    const top = sortedTable(tour.table).slice(0, 4).map((r) => r.id);
    const po = {
      q1: { a: top[0], b: top[1], winner: null, loser: null },
      elim: { a: top[2], b: top[3], winner: null, loser: null },
      q2: { a: null, b: null, winner: null, loser: null },
      final: { a: null, b: null, winner: null },
      step: "q1",
    };
    setTour((prev) => ({ ...prev, playoffs: po }));
    setScreen("playoffs");
  };
  function advancePlayoff(stage, winnerId) {
    setTour((prev) => {
      const t = JSON.parse(JSON.stringify(prev));
      const po = t.playoffs;
      const cur = po[stage];
      const loserId = cur.a === winnerId ? cur.b : cur.a;
      cur.winner = winnerId; cur.loser = loserId;
      if (stage === "q1") { po.final.a = winnerId; po.q2.a = loserId; po.step = "elim"; }
      else if (stage === "elim") { po.q2.b = winnerId; po.step = "q2"; }
      else if (stage === "q2") { po.final.b = winnerId; po.step = "final"; }
      else if (stage === "final") { po.step = "done"; t.champion = winnerId; }
      return t;
    });
  }
  const playPlayoff = (stage) => {
    const cur = tour.playoffs[stage];
    const oId = cur.a === userId ? cur.b : cur.a;
    launchMatch(oId, "playoff", stage);
  };
  const simPlayoff = (stage) => {
    const cur = tour.playoffs[stage];
    const aXI = autoPickXI(squadForTeam(cur.a)), bXI = autoPickXI(squadForTeam(cur.b));
    const sim = simMatch(aXI, bXI);
    const winnerId = sim.winner === "a" ? cur.a : sim.winner === "b" ? cur.b : (Math.random() < 0.5 ? cur.a : cur.b);
    advancePlayoff(stage, winnerId);
  };

  // when playoffs finished, jump to champion screen
  useEffect(() => {
    if (tour && tour.playoffs && tour.playoffs.step === "done" && tour.champion && screen === "playoffs") {
      setScreen("champion");
    }
  }, [tour, screen]);

  /* ---- result continue routing ---- */
  const resultContinue = () => {
    if (!matchCtx || matchCtx.kind === "single") { goHome(); return; }
    if (matchCtx.kind === "league") { setScreen("hub"); return; }
    if (matchCtx.kind === "playoff") {
      if (tour && tour.playoffs && tour.playoffs.step === "done") setScreen("champion");
      else setScreen("playoffs");
    }
  };
  const resultLabel = (!matchCtx || matchCtx.kind === "single") ? "Back to Home" : matchCtx.kind === "playoff" ? "Continue" : "Back to campaign";

  /* ---- render ---- */
  const userMeta = userId ? teamMetaFor(userId) : null;
  const oppMeta = oppId ? teamMetaFor(oppId) : null;

  return (
    <>
      <Styles />
      {screen === "loading" && <Loading done={() => setScreen("home")} />}
      {screen === "home" && <Home onMode={onMode} onSettings={() => setShowSettings(true)} />}
      {screen === "auction-type" && <AuctionTypeSelect onBack={goHome} onSelect={onAuctionType} />}
      {screen === "team" && <TeamSelect mode={mode} onBack={goHome} onDone={onTeamDone} />}
      {screen === "auction-retain" && auctionType && userMeta && (
        <AuctionRetention key={`${auctionType}-${userMeta.id}`} type={auctionType} teamMeta={userMeta} onBack={() => setScreen("team")} onHome={goHome} onTournament={startAuctionTournament} />
      )}
      {screen === "xi" && mode === "single" && xiStep === "user" && userMeta && (
        <XISelect key="u" teamMeta={userMeta} squad={userMeta.squad} label="Your team" onBack={() => setScreen("team")} onConfirm={onXIConfirm} withSubs />
      )}
      {screen === "xi" && mode === "single" && xiStep === "opp" && oppMeta && (
        <XISelect key="o" teamMeta={oppMeta} squad={oppMeta.squad} label="Opposition" onBack={() => setXiStep("user")} onConfirm={onXIConfirm} />
      )}
      {screen === "xi" && mode === "tournament" && userMeta && (
        <XISelect
          key={`t-${matchCtx?.kind || "match"}-${matchCtx?.stage || "league"}-${oppId || "opp"}`}
          teamMeta={userMeta}
          squad={userMeta.squad}
          label={`Pick XI${oppMeta ? ` vs ${oppMeta.short}` : ""}`}
          onBack={() => {
            setUserXI(null);
            setUserSubs([]);
            setMatchCtx(null);
            setOppId(null);
            setScreen(matchCtx?.kind === "playoff" ? "playoffs" : "hub");
          }}
          onConfirm={onXIConfirm}
          withSubs
        />
      )}
      {screen === "toss" && userMeta && oppMeta && <Toss userMeta={userMeta} oppMeta={oppMeta} onResult={onToss} />}
        {screen === "match" && <MatchScreen eng={eng} lang={settings.lang} onExit={goHome} onSettings={() => setShowSettings(true)} accent={userMeta?.primary} />}
      {screen === "result" && result && <ResultScreen result={result} onContinue={resultContinue} label={resultLabel} />}
      {screen === "hub" && tour && <TournamentHub tour={tour} userId={userId} onPlay={playLeague} onAutoPlay={autoPlayLeague} onTable={() => setScreen("table")} onHome={goHome} />}
      {screen === "table" && tour && <PointsTable table={tour.table} userId={userId} onBack={() => setScreen(tour.playoffs ? "playoffs" : "hub")} />}
      {screen === "playoffs" && tour && tour.playoffs && <Playoffs po={tour.playoffs} userId={userId} onPlay={playPlayoff} onSim={simPlayoff} onHome={goHome} />}
      {screen === "champion" && tour && tour.champion && <Champion id={tour.champion} userId={userId} onHome={goHome} />}
      {showSettings && <SettingsModal settings={settings} setSettings={setSettings} onClose={() => setShowSettings(false)} />}
    </>
  );
}
