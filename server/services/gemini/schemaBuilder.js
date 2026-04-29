const { scaleToPromptText } = require('./promptBuilder');

function categoryValueSchema() {
  return {
    type: "array",
    minItems: 2,
    description: "各カテゴリごとの評価値 -1.0~1.0",
    items: {
      type: "object",
      properties: {
        category_name:{ type:"string", description:"カテゴリ名" },
        value:{ type:"float", minimum:-1.0, maximum:1.0, description:"値" }
      },
      required:["category_name","value"]
    }
  };
}

function buildResponseSchema(scale1,scale2){
  return {
    type:"object",
    properties:{
      start:{type:"string"},
      end:{type:"string"},
      direct_quote_or_visual_fact:{type:"string"},
      summary:{type:"string"},
      scale1_category:{type:"string",description:`${scaleToPromptText(scale1)}`},
      scale2_category:{type:"string",description:`${scaleToPromptText(scale2)}`},
      scale1_value: categoryValueSchema(),
      scale2_value: categoryValueSchema()
    },
    required:["start","end","direct_quote_or_visual_fact","summary","scale1_category","scale2_category"]
  };
}
function buildMultiResponseSchema(scale1,scale2){
  return {type:"array", items: buildResponseSchema(scale1,scale2)};
}

module.exports={buildResponseSchema,buildMultiResponseSchema};