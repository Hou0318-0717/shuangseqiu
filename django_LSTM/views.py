from django.shortcuts import render
from.import LSTService
# Create your views here.
def index(request):
    return render(request,"index.html")
def red_number_top10(request):
    return LSTService.red_number_top10(request)
def blue_number_top7(request):
    return LSTService.blue_number_top7(request)
'''
红球的奇偶比
'''
def red_number_odd_even(request):
    return LSTService.red_number_odd_even(request)
def cold_hot_number(request):
    return LSTService.cold_hot_number(request)
def LSTM_model_data(req):
    return LSTService.LSTM_model_data(req)
def number_winners(request):
    return LSTService.number_winners(request)
'''
6.中奖号码的奇偶比统计
'''
def winning_number_odd_even(request):
    return LSTService.winning_number_odd_even(request)
'''
红球中奖率最低的五个数字
'''
def red_number_bottom5(request):
    return LSTService.red_number_bottom5(request)