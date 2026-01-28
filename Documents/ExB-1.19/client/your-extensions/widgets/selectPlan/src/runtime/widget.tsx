import {
  React,
  type AllWidgetProps,
  appActions,
  MessageManager,
  ButtonClickMessage,
} from 'jimu-core';
import type { IMConfig } from '../config';
import Query from 'esri/rest/support/Query';
import FeatureLayer from 'esri/layers/FeatureLayer';
import { ResultsFieldSetting } from 'dist/widgets/arcgis/query/src/setting/results-field';
import { useEffect, useState } from 'react';
import { CalciteOption, CalciteSelect } from 'calcite-components';

const Widget = (props: AllWidgetProps<IMConfig>) => {
  const storeState = event => {
      props.dispatch(
       appActions.widgetStatePropChange('widget_5','selectedPlan',event.target.value)
      );

    //props.dispatch.selectedPlan = event.target.value;
    
  };

  //let user = props.user.username;
  
  let user = props?.user?.username;
  const [planArr, setPlanArr] = useState(['Select A Plan']);

  let layer = new FeatureLayer({
    portalItem: {
      id: 'fe99b3f489534897838074a87ed7e425',
    },
  });

  const query = layer.createQuery();
  query.where = `users LIKE '%${user}%'`;
  query.outFields = ['*'];

  useEffect(() => {
    layer.queryFeatures(query).then(results => {
      console.log(results.features);

      for (let i = 0; i < results.features.length; i++) {
        setPlanArr(planArr => [
          ...planArr,
          results.features[i].attributes.plan_name,
        ]);
      }

      console.log(planArr);
    });
  }, []);

  return (
    <div className="widget-demo jimu-widget m-2">
      <CalciteSelect onCalciteSelectChange={e => storeState(e)}>
        {planArr.map((e, index) => (
          <CalciteOption key={index} value={e}>
            {e}
          </CalciteOption>
        ))}
      </CalciteSelect>
    </div>
  );
};

export default Widget;
