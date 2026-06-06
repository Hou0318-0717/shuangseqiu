from lxml import etree  #html结构解析包
import requests     #远程请求包
import pandas as pd
import random
import time

#代理池，模拟不同的浏览器对网站发送请求
ua_list=[
        'Mozilla/4.0 (compatible; MSIE 7.0; Windows NT 5.1; Maxthon 2.0',
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_7_0) AppleWebKit/535.11 (KHTML, like Gecko) Chrome/17.0.963.56 Safari/535.11',
        'User-Agent:Opera/9.80 (Windows NT 6.1; U; en) Presto/2.8.131 Version/11.11',
        'Mozilla/5.0 (Windows NT 6.1; rv:2.0.1) Gecko/20100101 Firefox/4.0.1',
        'Mozilla/4.0 (compatible; MSIE 7.0; Windows NT 6.0)',
        'Mozilla/5.0 (Windows; U; Windows NT 6.1; en-us) AppleWebKit/534.50 (KHTML, like Gecko) Version/5.1 Safari/534.50',
        'Mozilla/5.0 (compatible; MSIE 9.0; Windows NT 6.1; Trident/5.0',
        'Mozilla/4.0 (compatible; MSIE 7.0; Windows NT 5.1',
        'Mozilla/4.0 (compatible; MSIE 6.0; Windows NT 5.1',
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.6; rv:2.0.1) Gecko/20100101 Firefox/4.0.1',
    ]

def get_data(page):
    url = f"http://kaijiang.zhcw.com/zhcw/html/ssq/list_{page}.html"
    headers = {"User-Agent": random.choice(ua_list)}
    try:
        rs = requests.get(url, headers=headers, timeout=100)
        print(f"正在爬取第{page}页的彩票数据...............")
        #print(rs)
        if rs.status_code != 200:
            print(f"Page {page} failed with status code {rs.status_code}")
            return []
        html = etree.HTML(rs.text)   #text：爬取的所有文本
        #print(rs.text)
        rows = html.xpath('//table[@class="wqhgt"]//tr')[2:] #跳过表头前2行标签
        #print(rows)
        data_list = []

        for row in rows:
            tds = row.xpath('./td')
            #print(tds)
            if len(tds) < 6:
                continue
            #1.开奖日期
            date = tds[0].xpath('.//text()')[0].strip()
            #print(date)
            #2.期号
            issue = tds[1].xpath('.//text()')[0].strip()
            #print(issue)
            #红球和蓝色球
            ems = tds[2].xpath('.//em/text()')
            #print(ems)
            if len(ems) < 7:
                continue
            #红球
            red_balls = ems[0:6]
            #蓝球
            blue_balls = ems[6]
            #销售额
            sales = tds[3].xpath('.//text()')[0].replace(',','').strip()
            #print(sales)
            #一等奖
            first_prize = tds[4].xpath('.//text()')[0].replace(',','').strip()
            #print(first_prize)
            second_prize = tds[5].xpath('.//text()')[0].replace(',','').strip()
            #中奖号码
            winning_number = ' '.join(red_balls) + ' '+ blue_balls
            #存入列表
            data_list.append([
                date,
                issue,
                red_balls[0], red_balls[1], red_balls[2],
                red_balls[3], red_balls[4], red_balls[5],
                blue_balls,
                winning_number,
                sales,
                first_prize,
                second_prize,
            ])
        return data_list

    except Exception as e:
        print(f"Error on page: {page}:{e}")
        return []

'''
存储数据
'''
def save_to_csv(all_data):
    columns = [
        "开奖日期","期号",
        "红1","红2","红3","红4","红5","红6",
        "蓝球",
        "中奖号码",
        '销售额(元)',
        '一等奖(注)',
        '二等奖(注)'
    ]
    df = pd.DataFrame(all_data, columns=columns)
    df.to_csv("twoballcolor.csv",index=False, encoding='utf-8')
    print(f"Saved {len(df)} records to csv")


#使用main函数调用爬虫方法
if __name__ == "__main__":
    #声明一个列表存储爬取的所有数据
    all_result = []
    total_pages = int(input("请输入需要爬取的页数："))
    for i in range(1, total_pages):
        page_data = get_data(i)
        all_result.extend(page_data)
        time.sleep(0.1)

    #存储到DataFrame中
    save_to_csv(all_result)

