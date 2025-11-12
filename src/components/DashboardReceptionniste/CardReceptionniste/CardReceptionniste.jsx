import React, { useState } from 'react'
import { motion, LayoutGroup } from 'framer-motion'
import { CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import './CardReceptionniste.css'
import Chart from 'react-apexcharts'
import { UilTimes } from '@iconscout/react-unicons'

const CardReceptionniste = (props) => {
  const [expanded, setExpanded] = useState(false)
  return (
    <LayoutGroup>
      {
        expanded? 
          <ExpandedCard param={props} setExpanded={()=>setExpanded(false)}/>:
          <CompactCard param = {props} setExpanded={()=>setExpanded(true)}/>
      }
    </LayoutGroup>
  )
}

function CompactCard ({param, setExpanded}) {
    const Png = param.png;
  return(
    <div className="CompactCard" style={{
      background : param.color.background,
      boxShadow: param.color.boxShadow
    }}
    onClick={setExpanded}
    layoutId='expandableCard'
    >
      <div className="radialBar">
        <CircularProgressbar
        value={param.barValue}
        text={`${param.barValue}%`}
        />
        <span>{param.title}</span>
      </div>
      <div className="detail">
        <Png />
        <span>{param.value}</span>
      </div>
    </div>
  )
}

function ExpandedCard({param, setExpanded}) {

  const data = {
    options: {
      chart: {
        type: "area",
        height: "auto",
      },

      dropShadow: {
        enabled: false,
        enabledOnSeries: undefined,
        top: 0,
        left: 0,
        blur: 3,
        color: "#000",
        opacity: 0.35,
      },

      fill: {
        colors: ["#fff"],
        type: "gradient",
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        curve: "smooth",
        colors: ["white"],
      },
      tooltip: {
        x: {
          format: "dd/MM/yy HH:mm",
        },
      },
      grid: {
        show: true,
      },
      xaxis: {
        type: "datetime",
        categories: [
          "2018",
          "2019",
          "2020",
          "2021",
          "2022",
          "2023",
          "2024",
        ]
      },
    },
    series: [
      {
        name: "Series 1",
        data: [31, 40, 28, 51, 42, 109, 100]
      }
    ]
  }

  return(
    <div className="ExpandedCard"
    style={{
      background: param.color.background,
      boxShadow: param.color.boxShadow
    }}
    layoutId='expandableCard'
    >
      <div style={{alignSelf: 'flex-end', cursor: 'pointer', color: 'white'}}>
        <UilTimes onClick={setExpanded} 
        
        />
      </div>
      <span>{param.title}</span>
      <div className="chartContainer">
        <Chart 
          series={param.series || data.series} 
          type='area' 
          options={data.options}
          width="100%"
          height="300px"
        />
      </div>
      <span>Last 24 hours</span>
    </div>
  );
}

export default CardReceptionniste