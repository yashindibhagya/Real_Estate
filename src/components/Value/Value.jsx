import React from 'react'
import {
    Accordion, AccordionItem,
    AccordionItemHeading,
    AccordionItemButton,
    AccordionItemPanel,
    AccordionItemState
} from 'react-accessible-accordion'
import 'react-accessible-accordion/dist/fancy-example.css'
import './Value.css'
import { MdOutlineArrowDropDown } from 'react-icons/md'
import data from '../../utils/accordion'

const Value = () => {
    return (
        <section className="v-wrapper">
            <div className="paddings innerWidth flexCenter v-container">

                {/* left side */}
                <div className="v-left">
                    <div className="image-container">
                        <img src="/02.jpeg" alt="" />
                    </div>
                </div>

                {/* Right side */}
                <div className="flexColStart v-right">
                    <span className='orangeText'>Our Value</span>
                    <span className='primaryText'>Value we Give to you</span>
                    <span className='secondaryText'>
                        We always ready to help by providing the best services for you.
                        <br />
                        We believe a good balance to live can make your life better</span>


                    <Accordion
                        className='accordion'
                        allowMultipleExpanded={false}
                        preExpanded={[0]}
                    >
                        {
                            data.map((item, i) => {
                                return (
                                    <AccordionItemState key={i}>
                                        {({ expanded }) => (
                                            <AccordionItem 
                                                className={`accordionItem ${expanded ? 'expanded' : ''}`} 
                                                uuid={i}
                                            >
                                                <AccordionItemHeading>
                                                    <AccordionItemButton className='flexCenter accordionButton'>
                                                        <div className="flexCenter icon">
                                                            {item.icon}
                                                        </div>
                                                        <span className="primaryText">{item.heading}</span>
                                                        <div className="flexCenter icon">
                                                            <MdOutlineArrowDropDown size={20} />
                                                        </div>
                                                    </AccordionItemButton>
                                                </AccordionItemHeading>
                                                <AccordionItemPanel>
                                                    <p className="secondaryText">{item.detail}</p>
                                                </AccordionItemPanel>
                                            </AccordionItem>
                                        )}
                                    </AccordionItemState>
                                )
                            })
                        }
                    </Accordion>
                </div>
            </div>
        </section>
    )
}

export default Value