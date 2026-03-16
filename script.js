// Date list
const dateArray = [
'24-Apr-2024',
'02-May-2024',
'09-May-2024',
'31-May-2024',
'21-Jun-2024'
];

// Strategy data
const strategyArray = [

{
View:'Bullish',
Value:{
'24-Apr-2024':['Bull Call Spread','Bull Put Spread','Bull Put Spread','Long Call'],
'02-May-2024':['Bull Call Spread','Bull Put Spread','Long Call'],
'09-May-2024':['Strategy Put','Strategy Call','Strategy Call']
}
},

{
View:'Bearish',
Value:{
'24-Apr-2024':['Bear Call Spread','Bear Call Spread','Long Put','Long Put'],
'31-May-2024':['Long Put','Long Put','Long Put'],
'21-Jun-2024':['Strategy3','Bear Put Spread','Long Put']
}
},

{
View:'RangeBound',
Value:{
'24-Apr-2024':['Short Straddle','Short Strangle','Iron Butterfly'],
'02-May-2024':['Short Straddle','Iron Butterfly']
}
},

{
View:'Volatile',
Value:{
'02-May-2024':['Long Straddle','Long Strangle'],
'09-May-2024':['Long Straddle','Long Strangle'],
'31-May-2024':['Long Straddle']
}
}

];

let currentView = 'Bullish';

const dateSelect = document.getElementById('dateSelect');
const strategyList = document.getElementById('strategyList');
const emptyState = document.getElementById('emptyState');


/* Populate dropdown */

dateArray.forEach(date=>{
  const option = document.createElement('option');
  option.value = date;
  option.textContent = date;
  dateSelect.appendChild(option);
});


/* View button click */

document.querySelectorAll('.view-btn').forEach(btn=>{
  btn.addEventListener('click',function(){

    document.querySelectorAll('.view-btn').forEach(b=>b.classList.remove('active'));

    this.classList.add('active');

    currentView = this.dataset.view;

    renderStrategies();
  });
});


dateSelect.addEventListener('change',renderStrategies);


/* Render strategies */

function renderStrategies(){

  const selectedDate = dateSelect.value;

  strategyList.innerHTML='';
  emptyState.innerHTML='';

  const viewData = strategyArray.find(item=>item.View === currentView);

  if(!viewData || !viewData.Value[selectedDate]){
      emptyState.innerHTML = `There are no strategies for <br><b>${selectedDate}</b>`;
      return;
  }

  const strategies = viewData.Value[selectedDate];

  const countMap = {};

  strategies.forEach(s=>{
    countMap[s] = (countMap[s] || 0) + 1;
  });


  Object.keys(countMap).forEach(name=>{

    const count = countMap[name];

    const card = document.createElement('div');
    card.className='card';

    const label = count === 1 ? 'Strategy' : 'Strategies';

    card.innerHTML = `
      <span>${name}</span>
      <span>• ${count} ${label}</span>
    `;

    strategyList.appendChild(card);

  });

}


/* Default load */

renderStrategies();