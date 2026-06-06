import pandas as pd
import numpy as np
from django.utils.translation.trans_null import activate
from tensorflow.keras.utils import to_categorical
import random
import os #文件路径
from django.conf import settings #获取django配置文件
from django.http import JsonResponse #将数据以JSON格式发送给前端

def red_number_top10(request):
    BASE_DIR=settings.BASE_DIR #获取父级项目的绝对路径
    csv_path=os.path.join(BASE_DIR,"django_LSTM","supder","twoballcolors.csv")#构造绝对路径
    df=pd.read_csv(csv_path)
    red_cols=["红1","红2","红3","红4","红5","红6"]
    df[red_cols]=df[red_cols].astype(int)#确保所取数据为整数
    df["蓝球"]=df["蓝球"].astype(int)
    reds=df[red_cols].values
    print(reds)
    bules=df["蓝球"].values
    total_draws=len(df)
    all_reds=reds.flatten()
    red_freq=pd.Series(all_reds).value_counts().sort_values(ascending=False).head(10)
    json_1={
        "code":200,
        "msg":"ok",
        "title":"红球中奖率最高的10个数字",
        "data":[{"number":int(k),"count":int(v)}for k,v in red_freq.items()]

    }
    return JsonResponse(json_1)

def blue_number_top7(request):
    BASE_DIR = settings.BASE_DIR  # 获取父级项目的绝对路径
    csv_path = os.path.join(BASE_DIR, "django_LSTM", "supder", "twoballcolors.csv")  # 构造绝对路径
    df = pd.read_csv(csv_path)
    df["蓝球"] = df["蓝球"].astype(int)
    blues = df["蓝球"].values#获取蓝球的数据
    total_draws = len(df)
    #分析出现次数最高的蓝球次数
    blue_freq=pd.Series(blues).value_counts().sort_values(ascending=False).head(7)
    json_2={
        "code":200,
        "msg":"ok",
        "title":"蓝球获奖率最高的7个数字",
        "data":[{"number":int(k),"count":int(v)}for k,v in blue_freq.items()]

    }
    return JsonResponse(json_2)
'''
3.红球的奇偶比
'''
def red_number_odd_even(request):
    #1.加载数据
    BASE_DIR = settings.BASE_DIR #获取父级目录的绝对路径
    csv_path = os.path.join(BASE_DIR,"django_LSTM","supder","twoballcolor.csv")
    df = pd.read_csv(csv_path)
    red_color = ["红1","红2","红3","红4","红5","红6"]
    df[red_color]=df[red_color].astype(int)#确保所有数据为整数

    #获取df中的值
    reds = df[red_color].values
    total_draws = len(df)
    #奇数比例
    odd_count = np.sum(reds % 2 == 1)
    even_count = np.sum(reds % 2 == 0)
    json_3={
        "code":200,
        "msg":"ok",
        "title":"红球的奇偶统计",
        "data":{
            "奇数数量":int(odd_count),
            "偶数数量":int(even_count),
            "奇数比例":round(odd_count / total_draws * 100/6 ,1),
            "偶数比例":round(even_count / total_draws * 100/6 ,1)
        }
    }
    return JsonResponse(json_3)
def cold_hot_number(request):
    BASE_DIR = settings.BASE_DIR  # 获取父级项目的绝对路径
    csv_path = os.path.join(BASE_DIR, "django_LSTM", "supder", "twoballcolors.csv")  # 构造绝对路径
    df = pd.read_csv(csv_path)
    red_cols = ["红1", "红2", "红3", "红4", "红5", "红6"]
    df[red_cols] = df[red_cols].astype(int)  # 确保所取数据为整数
    df["蓝球"] = df["蓝球"].astype(int)
    last_seen={}
    for idx,row in df.iterrows():
        for ball in row[red_cols]:
            last_seen[ball]=idx
    latest_idx=df.index[-1]
    cold_ball=[ball
               for ball,
               last_idx in last_seen.items()
               if latest_idx-last_idx>5

    ]
    hot_balls=[ball
               for ball,
               last_idx in last_seen.items()
               if latest_idx-last_idx<=5

    ]
    json_4={
        "code":200,
        "msg":"ok",
        "title":"冷热号分类",
        "data":{
            "冷号":cold_ball,
            "热号":hot_balls,
        }

    }
    return JsonResponse(json_4)

#根据往期彩票数据，预测下一期的中奖号码（机器学习）
#LSTM循环神经网络
def LSTM_model_data(req):

    #加载数据
    BASE_DIR=settings.BASE_DIR#获取django的根项目
    #构建csv文件
    csv_path=os.path.join(BASE_DIR,"django_LSTM","supder","twoballcolor.csv")
    df=pd.read_csv(csv_path)
    #提取列名
    red_cols = ["红1", "红2", "红3", "红4", "红5", "红6"]
    blue_col="蓝球"
    reds=df[red_cols].values.astype(int)
    blues=df[blue_col].values.astype(int)
    n_samples=len(df)
    print(f"共加载{n_samples}期开奖数据")
    #将红球转换为多标签的二值向量，每期6个红球，长度1~33的向量，中奖的号码设为1，未中为0
    def reds_to_multilabel(reds):
        labels=np.zeros((len(reds),33))#初始化为全0矩阵
        for i,balls in enumerate(reds):
            for ball in balls:
                #球的范围为1~33，对应序号为0~32
                labels[i,ball-1]=1
        return labels
    #转换后的红色标签,形状为（n_sanpl,33）
    red_labels=reds_to_multilabel(reds)
    """
    构建时间序列训练样本，使用过去的中奖期数预测下一期
    """
    SEQ_LEN=3000 #使用3000期数据训练模型
    def create_sequence_X_y(labels,seq_len=SEQ_LEN):
        X,y=[],[]
        #从seq_len期开始的训练
        for i in range(seq_len,len(labels)):
            X.append(labels[i-seq_len:i])#将训练作为输入，作为训练集
            y.append(labels[i])#将第i期作为目标
        return np.array(X),np.array(y)
    #生成红球的训练集，输入到LSTM模型中
    X_red,y_red=create_sequence_X_y(red_labels)
    #蓝球使用相同的输入序列
    X_blue=X_red
    #蓝球目标值，从蓝球数据中截取对应的部分
    y_blue=blues[SEQ_LEN:]
    #将蓝球标签转化为二值向量（ont-hot编码），（1-16）编码（0-15）
    y_blue_cat=to_categorical(y_blue-1,num_classes=16)
    print(f"红球训练集:X={X_red.shape},y={y_red.shape}")
    print(f"蓝球的训练集：X={X_blue.shape},y={y_blue.shape}")
    """
    构建LSTM算法模型
    输出红球（33维，sigmoid，多标签）
    输出蓝球（16，softmax，单标签）
    """
    from tansorflow.keras.models import Model
    from tansorflow.keras.layers import Input,LSTM,Dropout,Dence
    from tansorflow.keras.optimizers import Adam
    #定义输入层
    input_layer=Input(shape=(SEQ_LEN,33))
    #提前时序列
    lstm_out=LSTM(64,return_sequences=False)(input_layer)
    dropout_out=Dropout(0.3)(lstm_out)
    #红球分支
    red_output=Dence(33,activation="sigmoid",name="output")(dropout_out)
    blue_output=Dence(16,activation="softmax",name="blue_output")(dropout_out)
    #构建模型
    model=Model(input_layer,output=[red_output,blue_output])
    #编译模型
    model.compile(
        optimizer=Adam(learning_rate=0.001),
        loss={
            "red_output":"binary_crossentropy",
            "blue_output":"categorical_crossentropt",
        },
        metrics={
            "red_output":"binary_accuracy",
            "blue_output":"accuracy"
        }
    )
    #打印模型结构
    model.summary()
    #训练模型
    from tensorflow.keras.callbacks import EarlyStopping
    #验证损失函数，梯度下降不再下降时，就终止训练，保留当前权重
    early_stop=EarlyStopping(monitor="val_loss",patience=10,restore_best_weights=True)
    history=model.fit(
        X_red,{
            "red_output":red_output,
            "blue_output":blue_output,
        },
        epochs=100,
        batch_size=16,
        validation_split=0.2,
        callbacks=[early_stop],
        verbose=1,
    )
    """
    预测下一期
    """
    last_input=X_red[-1].reshape(1,SEQ_LEN,33)
    #模型预测
    red_pred,blue_pred=model.predict(last_input,verbose=1)#verbose=1（打印预测结果）
    #处理红球预测结果
    red_prods=red_pred[0]
    #获取获奖概率最高的6个球的索引
    top6_indices=np.argsort(red_prods)[-6:][::-1]
    #根据索引获取真实值
    predicted_reds=[idx+1 for idx in top6_indices]
    #蓝球处理结果
    blue_prod=blue_pred[0]
    #获取最大类别
    predicted_blue=np.argmax(blue_prod)+1

    predicted_red_native=[int(x)for x in predicted_reds]
    predicted_blue_native=int(predicted_blue)
    return  JsonResponse({
        "code":200,
        "msg":"ok",
        "data":{
            "红球1":predicted_red_native[0],
            "红球2":predicted_red_native[1],
            "红球3":predicted_red_native[2],
            "红球4":predicted_red_native[3],
            "红球5":predicted_red_native[4],
            "红球6":predicted_red_native[5],
            "蓝球":predicted_blue_native

        }
    })
"""
中奖人数分布
"""
def number_winners(request):
    BASE_DIR = settings.BASE_DIR  # 获取父级项目的绝对路径
    # 构建绝对路径
    csv_path = os.path.join(BASE_DIR,"django_LSTM","supder","twoballcolor.csv")
    df = pd.read_csv(csv_path)
    people=["一等奖(注)"]
    df["一等奖(注)"]=df["一等奖(注)"].astype(int)
    # 获取df中的值
    peoples=df["一等奖(注)"].values
    total_draws = len(df)  # 计算总条数
    #人数占比
    number_winners=np.sum(peoples<=10)
    number_winners1=np.sum((peoples>10) & (peoples<=20))
    number_winners2=np.sum(peoples>20)
    json_8={
        "code":200,
        "msg":"ok",
        "title":"中奖人数分布",
        "data":{
            "中奖人数小于10的期数":int(number_winners),
            "中奖人数大于10小于20的期数":int(number_winners1),
            "中奖人数大于20的期数":int(number_winners2),
            "小于10的比例":round(number_winners/total_draws*100,1),
            "大于10小于20的比例":round(number_winners1/total_draws*100,1),
            "大于20的比例":round(number_winners2/total_draws*100,1)
        }
    }
    return JsonResponse(json_8)
'''
6.中奖号码的奇偶比统计
'''
def winning_number_odd_even(request):
    #1.加载数据
    BASE_DIR = settings.BASE_DIR  #获取父级项目的绝对路径
    #构建绝对路径
    csv_path = os.path.join(BASE_DIR, "django_LSTM", "supder", "twoballcolor.csv")
    df = pd.read_csv(csv_path)
    red_cols = ['红1','红2','红3','红4','红5','红6']
    df[red_cols] = df[red_cols].astype(int) #确保所取数据为整数
    df['篮球'] = df['蓝球'].astype(int)

    # 获取红球和篮球数据
    reds = df[red_cols].values
    blues = df['篮球'].values

    total_draws = len(df)   # 计算总条数
    total_balls = len(reds) * 6 + len(blues)  # 总球数 = 红球数(6个/期) + 篮球数(1个/期)

    # 统计红球奇偶数
    red_odd_count = np.sum(reds % 2 == 1)
    red_even_count = np.sum(reds % 2 == 0)

    # 统计篮球奇偶数
    blue_odd_count = np.sum(blues % 2 == 1)
    blue_even_count = np.sum(blues % 2 == 0)

    # 总计奇偶数
    total_odd_count = red_odd_count + blue_odd_count
    total_even_count = red_even_count + blue_even_count

    json_6 = {
        "code": 200,
        "msg": "ok",
        "title": "中奖号码的奇偶比统计",
        "data": {
            "odd_number": int(total_odd_count),
            "even_number": int(total_even_count),
            "oddes": round(total_odd_count / total_balls * 100, 1),
            "evens": round(total_even_count / total_balls * 100, 1)
        }
    }
    return JsonResponse(json_6)
'''
红球中奖率最低的五个数字
'''
def red_number_bottom5(request):
    #1.加载数据
    BASE_DIR = settings.BASE_DIR  #获取父级项目的绝对路径
    #构建绝对路径
    csv_path = os.path.join(BASE_DIR, "django_LSTM", "supder", "twoballcolor.csv")
    df = pd.read_csv(csv_path)
    red_cols = ['红1','红2','红3','红4','红5',]
    df[red_cols] = df[red_cols].astype(int) #确保所取数据为整数
    # 获取df中的值
    reds = df[red_cols].values

    total_draws = len(df)  # 计算总条数
    # 将多维数组转换为一维数组
    all_reds = reds.flatten()
    red_freq = pd.Series(all_reds).value_counts().sort_values(ascending=True).head(5)
    json_10 = {
        "code": 200,
        "msg": "ok",
        "title": "红球中奖率最低的5个数字",
        "data": [{"number": int(k), "count": int(v)} for k, v in red_freq.items()]
    }
    return JsonResponse(json_10)






