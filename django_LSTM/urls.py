from django.urls import path

from .import views
from .views import LSTM_model_data

urlpatterns=[
    path("", views.index, name="go_index.html"),  # 表示默认请求路径

    # 跳转到中奖率最高的10个球
    path('red_number_top10/', views.red_number_top10, name='data_red_number_top10'),

    # 蓝球中奖率最高的top7
    path('blue_number_top7/', views.blue_number_top7, name="data_blue_number_top7"),

    ##红球奇偶比
    path('red_number_odd_even/',views.red_number_odd_even, name='data_red_number_odd_even'),

    # 冷热号分类
    path('cold_hot_number', views.cold_hot_number, name='data_cold_hot_number'),

    path("LSTM_model_data", views.LSTM_model_data, name="LSTM_model_data"),
    path("number_winners/",views.number_winners,name="number_winners"),

    path('winning_number_odd_even/', views.winning_number_odd_even, name='data_winning_number_odd_even'),
    path('red_number_bottom5/',views.red_number_bottom5,name='data_red_number_bottom5'),

]