import { React, type AllWidgetProps } from 'jimu-core';
import type { IMConfig } from '../config';
import { ResultsFieldSetting } from 'dist/widgets/arcgis/query/src/setting/results-field';
import { useEffect, useState } from 'react';
import { CalciteButton } from 'calcite-components';
import domToPdf from 'dom-to-pdf';

const Widget = (props: AllWidgetProps<IMConfig>) => {
  const exportPage = async () => {};

  return (
    <div className="widget-demo jimu-widget m-2">
      <CalciteButton
        type="button"
        onClick={() => {
          var element = document.getElementById('planDiv');
          var options = {
            filename: 'test.pdf',
          };
          domToPdf(element, options, function (pdf) {
            console.log('done');
          });
        }}
      >
        Export Plan
      </CalciteButton>
    </div>
  );
};

export default Widget;
